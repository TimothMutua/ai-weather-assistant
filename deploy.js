const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: './config/.env' });

const N8N_API_KEY = process.env.N8N_API_KEY;
const N8N_BASE_URL = process.env.N8N_BASE_URL || 'https://app.n8n.cloud/api/v1';

const headers = {
  'Authorization': `Bearer ${N8N_API_KEY}`,
  'Content-Type': 'application/json'
};

async function deployWorkflow(workflowFile) {
  try {
    console.log(`Deploying workflow: ${workflowFile}`);

    const workflowPath = path.join(__dirname, 'workflows', workflowFile);
    const workflowData = JSON.parse(fs.readFileSync(workflowPath, 'utf8'));

    // Try different payload formats for n8n Cloud API
    const payload = {
      workflow: workflowData
    };

    const response = await axios.post(
      `${N8N_BASE_URL}/workflows`,
      payload,
      { headers }
    );

    console.log(`✅ Successfully deployed: ${workflowFile}`);
    console.log(`   Workflow ID: ${response.data.id}`);
    console.log(`   Name: ${response.data.name}`);
    console.log(`   Direct Link: https://app.n8n.cloud/workflow/${response.data.id}`);

    return response.data;
  } catch (error) {
    console.error(`❌ Failed to deploy ${workflowFile}:`, error.response?.data || error.message);

    // Try alternative endpoint if the first fails
    if (error.response?.status === 404) {
      try {
        console.log(`   Trying alternative endpoint...`);
        const altResponse = await axios.post(
          `${N8N_BASE_URL}/workflows/import`,
          payload,
          { headers }
        );
        console.log(`✅ Successfully deployed via alternative endpoint: ${workflowFile}`);
        return altResponse.data;
      } catch (altError) {
        console.error(`   Alternative endpoint also failed:`, altError.response?.data || altError.message);
      }
    }

    throw error;
  }
}

async function deployAllWorkflows() {
  console.log('🚀 Starting deployment of AI Weather Assistant workflows...\n');

  const workflows = [
    'weather-data-fetcher.json',
    'location-pattern-analyzer.json',
    'ai-clothing-recommender.json',
    'email-sender.json',
    'main-orchestrator.json'
  ];

  const deployedWorkflows = [];

  for (const workflow of workflows) {
    try {
      const result = await deployWorkflow(workflow);
      deployedWorkflows.push(result);

      // Wait a bit between deployments
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(`Failed to deploy ${workflow}, continuing with others...`);
    }
  }

  console.log('\n📊 Deployment Summary:');
  console.log(`✅ Successfully deployed: ${deployedWorkflows.length}/${workflows.length} workflows`);

  if (deployedWorkflows.length > 0) {
    console.log('\n🔗 Deployed Workflows:');
    deployedWorkflows.forEach(workflow => {
      console.log(`   • ${workflow.name} (ID: ${workflow.id})`);
    });
  }

  console.log('\n📋 Next Steps:');
  console.log('1. Update the .env file with your actual API keys');
  console.log('2. Configure credentials in n8n for:');
  console.log('   - OpenWeather API');
  console.log('   - Email service (Gmail/SMTP)');
  console.log('3. Test each workflow manually');
  console.log('4. Activate the main orchestrator workflow');
  console.log('\n🎉 Your AI Weather Assistant is ready!');
}

// Check if API key is available
if (!N8N_API_KEY || N8N_API_KEY.includes('your_api_key')) {
  console.error('❌ Please set your N8N_API_KEY in config/.env file');
  process.exit(1);
}

deployAllWorkflows().catch(error => {
  console.error('💥 Deployment failed:', error);
  process.exit(1);
});