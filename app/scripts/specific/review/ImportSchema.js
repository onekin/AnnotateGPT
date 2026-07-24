import Alerts from '../../utils/Alerts'
import FileUtils from '../../utils/FileUtils'
import TaskRegistry from '../../tasks/TaskRegistry'
import general from '../../tasks/peer-review/templates/general.json'
import engineering from '../../tasks/peer-review/templates/engineering.json'
import caise from '../../tasks/peer-review/templates/caise.json'
import basic from '../../tasks/peer-review/templates/basic.json'
import actionResearch from '../../tasks/peer-review/templates/actionResearch.json'

// Maps the "id" declared in the active task's schema.json standardTemplates
// entries to the statically bundled JSON content. Webpack requires static
// imports, so bundled template files must be imported above; the id -> name
// mapping shown to the user, however, is fully driven by schema.json.
const TEMPLATE_FILES_BY_ID = { general, engineering, caise, basic, actionResearch }

class ImportSchema {
  static createConfigurationAnnotationsFromReview ({review, callback}) {
    // Create highlighter annotations
    let annotations = review.toAnnotations()
    // Send create highlighter
    window.abwa.storageManager.client.createNewAnnotations(annotations, (err, annotations) => {
      callback(err, annotations)
    })
  }

  static backupReviewGroup (callback) {
    // Get current group id
    let currentGroupId = window.abwa.groupSelector.currentGroup.id
    // Rename current group
    let date = new Date()
    let currentGroupNewName = 'ReviewAndGo-' + date.getFullYear() + '-' + date.getMonth() + '-' + date.getDay() + '-' + date.getHours()
    window.abwa.storageManager.client.updateGroup(currentGroupId, {
      name: currentGroupNewName}, (err, result) => {
      if (err) {
        callback(new Error('Unable to backup current annotation group.'))
      } else {
        callback(null, result)
      }
    })
  }

  /**
   * Ask user for a configuration file in JSON and it returns a javascript object with the configuration
   * @param callback
   */
  static askUserForConfigurationSchema (callback) {
    // Ask user to upload the file
    Alerts.inputTextAlert({
      title: 'Upload your configuration file',
      html: 'Here you can upload your json file with the configuration for the CoReviewer highlighter.',
      input: 'file',
      callback: (err, file) => {
        if (err) {
          window.alert('An unexpected error happened when trying to load the alert.')
        } else {
          // Read json file
          FileUtils.readJSONFile(file, (err, jsonObject) => {
            if (err) {
              callback(new Error('Unable to read json file: ' + err.message))
            } else {
              callback(null, jsonObject)
            }
          })
        }
      }
    })
  }

  /**
   * Ask user for a review model and it returns a javascript object with the configuration
   * @param callback
   */
  static askUserForStandardConfigurationSchema (callback) {
    // Standard templates are declared in the active task's schema.json,
    // so retargeting the extension to a new task only requires editing
    // that file, not this one.
    let standardTemplates = TaskRegistry.getActiveTask().schema.standardTemplates || []
    let showForm = () => {
      // Create form
      let html = ''
      let selectFrom = document.createElement('select')
      selectFrom.id = 'selectedReview'
      standardTemplates.forEach(template => {
        let option = document.createElement('option')
        option.text = template.name
        option.value = template.id
        selectFrom.add(option)
      })
      html += 'Selected model:' + selectFrom.outerHTML + '<br>'
      let templateId
      Alerts.multipleInputAlert({
        title: 'Please, select one of the review models',
        html: html,
        // position: Alerts.position.bottom, // TODO Must be check if it is better to show in bottom or not
        preConfirm: () => {
          templateId = document.querySelector('#selectedReview').value
        },
        showCancelButton: true,
        callback: (err) => {
          let jsonObject = TEMPLATE_FILES_BY_ID[templateId]
          if (err) {
            callback(new Error('Unable to read json file: ' + err.message))
          } else {
            callback(null, jsonObject)
          }
        }
      })
    }
    showForm()
  }
}

export default ImportSchema
