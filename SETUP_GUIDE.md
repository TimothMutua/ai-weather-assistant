# Quick Setup Guide for n8n Cloud

Since the automated deployment script needs specific n8n Cloud API access, here's how to manually set up your AI Weather Assistant:

## 🚀 Manual Import Steps

1. **Login to your n8n Cloud workspace**
   - Go to https://app.n8n.cloud
   - Sign in with your account

2. **Import Each Workflow**

   For each workflow file in the `workflows/` folder:

   a. **Click "Add Workflow" → "Import from file"**

   b. **Upload these files in this order:**
   - `weather-data-fetcher.json`
   - `location-pattern-analyzer.json`
   - `ai-clothing-recommender.json`
   - `email-sender.json`
   - `main-orchestrator.json` (this is your main workflow)

3. **Configure Credentials**

   After importing, you'll need to set up these credentials in n8n:

   ### OpenWeather API
   - **Type**: HTTP Header Auth
   - **Name**: `openWeatherMapApi`
   - **Header Name**: `appid`
   - **Header Value**: `your_openweather_api_key`
   - Get your key at: https://openweathermap.org/api

   ### Email Credentials
   - **Type**: SMTP
   - **Name**: `emailCredentials`
   - **Host**: `smtp.gmail.com` (for Gmail)
   - **Port**: `587`
   - **Security**: STARTTLS
   - **Username**: Your email address
   - **Password**: Your app password (for Gmail, create this in account settings)

4. **Update Webhook URLs**

   In the main orchestrator workflow, update these HTTP Request nodes to point to your actual webhook URLs:

   - Location analyzer webhook
   - Weather data webhook
   - Clothing recommendation webhook
   - Email sender webhook

5. **Test Each Workflow**

   Test each sub-workflow individually by triggering their webhooks manually with sample data.

6. **Activate the Main Workflow**

   Once everything is tested, activate the "AI Weather Assistant - Main Orchestrator" workflow. It will run every day at 6 AM.

## 🔧 Configuration

### Update User Preferences

In the main orchestrator workflow, find the "Initialize Daily Workflow" node and update:

```javascript
const userPreferences = {
  temperatureSensitivity: 'normal', // 'cold', 'normal', 'warm'
  workFromHome: false,              // Set to true if you work from home
  gymFrequency: 'medium',           // 'low', 'medium', 'high'
  email: 'your-email@example.com',  // Your email address
  timezone: 'America/New_York'      // Your timezone
};
```

### Update Location Data

In the location pattern analyzer, update the coordinates and locations to match your actual routine:

```javascript
weekday: [
  {
    name: "Home",
    lat: 40.7128,    // Your home latitude
    lon: -74.0060,   // Your home longitude
    timeRange: "6:00-9:00",
    confidence: 0.95
  },
  {
    name: "Office",
    lat: 40.7589,    // Your office latitude
    lon: -73.9851,   // Your office longitude
    timeRange: "9:00-17:00",
    confidence: 0.90
  }
  // Add more locations as needed
]
```

## 📧 Email Preview

Your daily email will look like this:

```
🌤️ Your Weather-Smart Outfit Guide
Monday, September 30th, 2025

🚨 Priority Alerts
🌧️ High chance of rain - bring umbrella!

📍 HOME (7-9 AM): 55°F, partly cloudy
👕 Clothing Recommendations:
• Base Layer: Long sleeve shirt, Jeans or trousers
• Outerwear: Light sweater or cardigan

📍 OFFICE (9 AM-5 PM): 62-70°F, 70% rain after 2 PM
👕 Clothing Recommendations:
• Accessories: Umbrella (essential)
• Outerwear: Waterproof jacket
• Special: Business appropriate attire, Extra layer for AC

💡 Today's Insights
• Temperature varies by 15°F today - dress in layers!
• Rain expected during: 9:00-17:00

Have a wonderful day! Stay comfortable and dry! 🌈
- Your AI Weather Assistant
```

## 🎯 What Each Workflow Does

1. **Main Orchestrator** - Runs daily at 6 AM, coordinates everything
2. **Location Pattern Analyzer** - Predicts where you'll go based on day type
3. **Weather Data Fetcher** - Gets hourly forecasts for each location
4. **AI Clothing Recommender** - Analyzes weather and suggests outfits
5. **Email Sender** - Formats and sends the beautiful daily email

## 🛠 Troubleshooting

- **No email received**: Check spam folder, verify SMTP credentials
- **Weather errors**: Validate OpenWeather API key and quota
- **Workflow failures**: Check execution logs in n8n for detailed errors

## 🎉 You're All Set!

Once configured, your AI Weather Assistant will:
- Wake up at 6 AM every day
- Analyze your likely locations
- Get weather for each spot
- Suggest perfect outfits
- Send a beautiful email to start your day right!

Enjoy your perfectly coordinated outfits! 🌟