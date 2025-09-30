# 🚀 Manual Import Instructions for n8n Cloud

Since the API deployment requires specific permissions, here's the step-by-step manual import process:

## 📱 Direct Dashboard Access

**Your n8n Cloud Dashboard:** https://app.n8n.cloud/dashboard

## 🔧 Step-by-Step Import Process

### 1. Login to n8n Cloud
- Go to: https://app.n8n.cloud/login
- Sign in with your account

### 2. Import Workflows (IN THIS ORDER)

#### A. Import Weather Data Fetcher
1. Click **"+ Add Workflow"** → **"Import from file"**
2. Upload: `workflows/weather-data-fetcher.json`
3. Save the workflow
4. **Direct Link:** https://app.n8n.cloud/workflow/[WORKFLOW_ID_WILL_APPEAR_HERE]

#### B. Import Location Pattern Analyzer
1. Click **"+ Add Workflow"** → **"Import from file"**
2. Upload: `workflows/location-pattern-analyzer.json`
3. Save the workflow

#### C. Import AI Clothing Recommender
1. Click **"+ Add Workflow"** → **"Import from file"**
2. Upload: `workflows/ai-clothing-recommender.json`
3. Save the workflow

#### D. Import Email Sender
1. Click **"+ Add Workflow"** → **"Import from file"**
2. Upload: `workflows/email-sender.json`
3. Save the workflow

#### E. Import Main Orchestrator (MOST IMPORTANT)
1. Click **"+ Add Workflow"** → **"Import from file"**
2. Upload: `workflows/main-orchestrator.json`
3. Save the workflow
4. **This is your main automation that runs daily at 6 AM**

### 3. Configure Credentials

#### OpenWeather API Credential
1. Go to **Settings** → **Credentials**
2. Click **"+ Add Credential"**
3. Search for **"HTTP Header Auth"**
4. Set:
   - **Name:** `openWeatherMapApi`
   - **Header Name:** `appid`
   - **Header Value:** `[YOUR_OPENWEATHER_API_KEY]`
5. Get your API key at: https://openweathermap.org/api

#### Email Credentials
1. Go to **Settings** → **Credentials**
2. Click **"+ Add Credential"**
3. Search for **"SMTP"**
4. Set:
   - **Name:** `emailCredentials`
   - **Host:** `smtp.gmail.com`
   - **Port:** `587`
   - **Security:** `STARTTLS`
   - **Username:** Your email address
   - **Password:** Your Gmail app password

### 4. Update Webhook URLs

In the **Main Orchestrator** workflow, update these HTTP Request nodes:

1. **Analyze Location Patterns** node → URL: `https://[YOUR_N8N_INSTANCE]/webhook/location-analysis`
2. **Fetch Weather Data** node → URL: `https://[YOUR_N8N_INSTANCE]/webhook/weather-data`
3. **Generate AI Clothing Recommendations** node → URL: `https://[YOUR_N8N_INSTANCE]/webhook/clothing-recommendations`
4. **Send Daily Email** node → URL: `https://[YOUR_N8N_INSTANCE]/webhook/send-email`

### 5. Activate Workflows

1. **First activate the sub-workflows** (in this order):
   - Weather Data Fetcher
   - Location Pattern Analyzer
   - AI Clothing Recommender
   - Email Sender

2. **Finally activate the Main Orchestrator**

### 6. Test the System

1. **Manual Test:** Click **"Test workflow"** on the Main Orchestrator
2. **Check Execution:** Go to **Executions** to see if it ran successfully
3. **Verify Email:** Check your inbox for the test email

## 🎯 Expected Workflow URLs

Once imported, your workflows will be available at:

- **Main Dashboard:** https://app.n8n.cloud/dashboard
- **Weather Data Fetcher:** https://app.n8n.cloud/workflow/[ID1]
- **Location Pattern Analyzer:** https://app.n8n.cloud/workflow/[ID2]
- **AI Clothing Recommender:** https://app.n8n.cloud/workflow/[ID3]
- **Email Sender:** https://app.n8n.cloud/workflow/[ID4]
- **Main Orchestrator:** https://app.n8n.cloud/workflow/[ID5]

## 📧 Customize Your Settings

### Update User Preferences
In the **Main Orchestrator** → **"Initialize Daily Workflow"** node:

```javascript
const userPreferences = {
  temperatureSensitivity: 'normal',     // 'cold', 'normal', 'warm'
  workFromHome: false,                  // true if you work from home
  gymFrequency: 'medium',               // 'low', 'medium', 'high'
  email: 'your-email@example.com',      // YOUR EMAIL HERE
  timezone: 'America/New_York'          // YOUR TIMEZONE
};
```

### Update Location Coordinates
In the **Location Pattern Analyzer** → **"Analyze Location Patterns"** node:

```javascript
weekday: [
  {
    name: "Home",
    lat: 40.7128,                      // YOUR HOME LATITUDE
    lon: -74.0060,                     // YOUR HOME LONGITUDE
    timeRange: "6:00-9:00",
    confidence: 0.95
  },
  {
    name: "Office",
    lat: 40.7589,                      // YOUR OFFICE LATITUDE
    lon: -73.9851,                     // YOUR OFFICE LONGITUDE
    timeRange: "9:00-17:00",
    confidence: 0.90
  }
  // Add more locations as needed
]
```

## 🔄 Daily Automation Schedule

Your **Main Orchestrator** is set to run **every day at 6:00 AM** and will:

1. ✅ Analyze your location patterns
2. ✅ Fetch weather for predicted locations
3. ✅ Generate AI clothing recommendations
4. ✅ Send beautiful email with outfit suggestions

## 🆘 Troubleshooting

- **No workflows visible:** Check if you're logged into the correct n8n account
- **Import fails:** Ensure JSON files aren't corrupted, try importing one by one
- **No email received:** Check spam folder, verify SMTP credentials
- **Weather errors:** Validate OpenWeather API key at their website

## ✅ Success Checklist

- [ ] All 5 workflows imported successfully
- [ ] OpenWeather API credential configured
- [ ] Email SMTP credential configured
- [ ] Webhook URLs updated in Main Orchestrator
- [ ] User preferences updated (email, timezone, locations)
- [ ] All workflows activated
- [ ] Manual test completed successfully
- [ ] Daily 6 AM schedule activated

## 🎉 You're All Set!

Once everything is configured, you'll receive a beautiful daily email every morning at 6 AM with personalized weather and clothing recommendations!

**Dashboard Link:** https://app.n8n.cloud/dashboard