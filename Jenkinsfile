@Library("rk-library")_

pipeline {
  agent {
    node {
      label 'amber'
    }
  }
  environment {
    SENTRY_ENVIRONMENT = 'production'
    SENTRY_RELEASE = "1.0.$BUILD_ID"
    SLACK_CHANNEL = '#_jenkins'
    CLICKUP_PROJECT_ID = '31586744'
    SONAR_PROJECT_ID='rk-package_rk-node_AYuz5TJ9c0fmoqcjQOGv'
    SONAR_TOKEN=credentials('SONAR_TOKEN')
    NPM_TOKEN=credentials('NPM_TOKEN')
    DB_URL='mysql://db_rk_node_test:1h2e8Ww6s@topaz.rockapps.com.br:3306/db_rk_node_test'
  }
  post {
    failure { rkJobFailure() }
    success { rkJobSuccess() }
    unstable { rkJobUnstable() }
    //always { rkJobTimeTrack() }
  }
  stages {
    stage('Begin') {
      steps {
        rkJobStart()
      }
    }

    stage('Build') {
      steps {
        sh "yarn install"
        sh "npm version ${env.SENTRY_RELEASE} --git-tag-version false"
        sh "yarn build"
      }
    }
    stage('Tag Release') {
      steps {
          rkGitLabTagVersion()
      }
    }

    stage('Unit Test') {
      steps {
        script {
          try {
            echo 'Unit Testing'
            sh 'yarn db'
            sh 'yarn test:ci:jenkins'
            rkPublishTestNodeAPI()
          } catch (err) {
            rkPublishTestNodeAPI()
            unstable "Unit Testing Failed"
          }
        }
      }
    }
    stage('Static Analysis') {
      steps {
        rkSonarAnalysis()
      }
    }
    stage('NPM Publish') {
      steps {
        script {
          if (currentBuild.result == 'UNSTABLE') {
            echo "Skipping NPM Publish - Build Unstable"
            unstable "Skipping NPM Publish - Build Unstable"
          }else{
            sh "npm config set '//registry.npmjs.org/:_authToken' \"${env.NPM_TOKEN}\""
            sh "npm publish"
          }
        }
      }
    }
  }
}
