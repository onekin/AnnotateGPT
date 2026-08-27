import path from 'path'
import gulp from 'gulp'
import gulpif from 'gulp-if'
import { log, colors } from 'gulp-util'
import named from 'vinyl-named'
import webpack from 'webpack'
import gulpWebpack from 'webpack-stream'
import plumber from 'gulp-plumber'
import livereload from 'gulp-livereload'
import through2 from 'through2'
import args from './lib/args'

const ENV = args.production ? 'production' : 'development'

// jsPDF's "pdfobjectnewwindow" output mode loads pdfobject.js from
// cdnjs.cloudflare.com at runtime, which is remotely hosted code and is
// forbidden in Manifest V3. This extension never uses that mode (PDFs are
// saved via pdf.save() in Screenshots.js), so we neutralize the CDN URL in
// every emitted bundle to keep the packaged code free of remote references.
const stripJsPdfRemoteCode = () => through2.obj(function (file, enc, cb) {
  if (file.isBuffer()) {
    file.contents = Buffer.from(
      file.contents.toString(enc).replace(
        /"https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/pdfobject\/[^"]*"/g,
        '""'
      ),
      enc
    )
  }
  cb(null, file)
})

gulp.task('scripts', () => {
  return gulp.src(['app/scripts/*.js'])
    .pipe(plumber({
      // Webpack will log the errors
      errorHandler () {}
    }))
    .pipe(named())
    .pipe(gulpWebpack({
      devtool: args.sourcemaps ? 'inline-source-map' : false,
      watch: args.watch,
      mode: 'development', // TODO Set to ENV. Currently uglify is not encoding contentScript.js in UTF-8
      resolve: {
        alias: {
          // jspdf's ESM build loads canvg/dompurify via dynamic import(), which
          // makes webpack emit chunk-loading code with `publicPath: 'auto'`.
          // That throws "Automatic publicPath is not supported in this browser"
          // inside content scripts (file:// pages have no detectable script URL).
          // The UMD build uses static require() instead, so no chunks are emitted.
          jspdf$: path.resolve(__dirname, '../node_modules/jspdf/dist/jspdf.umd.min.js'),
          // jspdf's optional HTML/SVG rendering deps. This extension only adds
          // PNG screenshots to PDFs, so these are never used at runtime.
          // Dropping them also removes their bundled legacy-IE polyfills,
          // which the Chrome Web Store flags as obfuscated code.
          canvg: false,
          dompurify: false
        }
      },
      plugins: [
        new webpack.ProvidePlugin({
          $: 'jquery',
          jQuery: 'jquery',
          'window.jQuery': 'jquery',
          Popper: ['popper.js', 'default']
        }),
        new webpack.DefinePlugin({
          'process.env.NODE_ENV': JSON.stringify(ENV),
          'process.env.VENDOR': JSON.stringify(args.vendor)
        })
      ],
      module: {
        rules: [{
          test: /\.js$/,
          loader: 'babel-loader'
        }]
      }
    },
    webpack,
    (err, stats) => {
      if (err) return
      log(`Finished '${colors.cyan('scripts')}'`, stats.toString({
        chunks: false,
        colors: true,
        cached: false,
        children: false
      }))
    }))
    .pipe(stripJsPdfRemoteCode())
    .pipe(gulp.dest(`dist/${args.vendor}/scripts`))
    .pipe(gulpif(args.watch, livereload()))
})
