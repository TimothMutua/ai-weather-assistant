# AI Weather Assistant for n8n

An intelligent automation that sends personalized daily weather and clothing recommendations every morning at 6 AM.

## 🌟 Features

- **Smart Location Analysis**: Predicts where you'll go based on 30-day patterns
- **Weather Integration**: Gets detailed forecasts for each location
- **AI Clothing Recommendations**: Suggests appropriate outfits for the entire day
- **Beautiful Email Reports**: Sends personalized morning emails with outfit guidance
- **Temperature Sensitivity**: Adapts recommendations to your preferences
- **Weather Alerts**: Priority notifications for severe weather conditions

## 📁 Project Structure

```
ai-weather-assistant/
├── workflows/
│   ├── main-orchestrator.json          # Main workflow with 6 AM trigger
│   ├── location-pattern-analyzer.json  # Analyzes daily location patterns
│   ├── weather-data-fetcher.json       # Fetches weather for each location
│   ├── ai-clothing-recommender.json    # Generates clothing suggestions
│   └── email-sender.json              # Formats and sends daily emails
├── config/
│   └── .env                           # Configuration and API keys
├── deploy.js                          # Deployment script
├── package.json                       # Project dependencies
└── README.md                         # This file
```

## 🚀 Quick Setup

1. **Install Dependencies**
   ```bash
   cd ai-weather-assistant
   npm install
   ```

2. **Configure Environment Variables**
   Edit `config/.env` with your actual API keys:
   ```env
   N8N_API_KEY=your_n8n_api_key_here
   OPENWEATHER_API_KEY=your_openweather_api_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   USER_EMAIL=recipient@example.com
   USER_TIMEZONE=America/New_York
   ```

3. **Deploy to n8n**
   ```bash
   node deploy.js
   ```

## 🔧 Configuration

### Required API Keys

1. **OpenWeather API** (Free tier available)
   - Sign up at: https://openweathermap.org/api
   - Add API key to `.env`

2. **Email Service**
   - Gmail: Enable 2FA and create App Password
   - Other SMTP: Configure host, port, credentials

### n8n Credentials Setup

After deployment, configure these credentials in your n8n workspace:

1. **OpenWeather API**
   - Type: HTTP Header Auth
   - Header: `appid`
   - Value: Your OpenWeather API key

2. **Email Credentials**
   - Type: SMTP
   - Host: `smtp.gmail.com` (for Gmail)
   - Port: `587`
   - Username: Your email
   - Password: Your app password

## 🎯 How It Works

### Daily Process (6 AM Trigger)

1. **Location Analysis** - Predicts where you'll go today based on patterns
2. **Weather Fetching** - Gets hourly forecasts for each location
3. **AI Recommendations** - Analyzes weather and suggests clothing
4. **Email Generation** - Creates beautiful HTML email with all info
5. **Delivery** - Sends personalized email to your inbox

### Sample Email Content

```
📍 HOME (7-9 AM): 55°F, partly cloudy
→ Wear: Light jacket or cardigan

📍 OFFICE (9 AM-5 PM): 62-70°F, 70% rain after 2 PM
→ Bring: Umbrella, keep jacket for cold AC

📍 GYM (5:30-7 PM): 68°F, light rain
→ Pack: Gym clothes in waterproof bag

🌙 EVENING COMMUTE (7-8 PM): 61°F, cloudy
→ You'll want that jacket again for the drive home
```

## 🛠 Customization

### User Preferences

Modify the preferences in `main-orchestrator.json`:

```javascript
const userPreferences = {
  temperatureSensitivity: 'normal', // 'cold', 'normal', 'warm'
  workFromHome: false,              // Affects office predictions
  gymFrequency: 'medium',           // 'low', 'medium', 'high'
  preferredStyle: 'business-casual' // Clothing style preference
};
```

### Location Patterns

Update location patterns in `location-pattern-analyzer.json` to match your routine:

```javascript
weekday: [
  {
    name: "Home",
    lat: 40.7128,
    lon: -74.0060,
    timeRange: "6:00-9:00",
    confidence: 0.95
  },
  // Add your locations...
]
```

## 🧪 Testing

1. **Test Individual Workflows**
   - Use webhooks to test each component
   - Check logs for any errors

2. **Test Full Integration**
   - Manually trigger the main orchestrator
   - Verify email delivery

3. **Validate Weather Data**
   - Ensure OpenWeather API is working
   - Check coordinate accuracy

## 📧 Email Customization

The email template includes:
- Weather emoji indicators
- Temperature ranges
- Rain probability alerts
- Location-specific recommendations
- Priority weather alerts
- Personalized insights

Customize the HTML template in `email-sender.json` to match your preferences.

## 🔍 Troubleshooting

### Common Issues

1. **No Email Received**
   - Check email credentials
   - Verify SMTP settings
   - Check spam folder

2. **Weather Data Errors**
   - Validate OpenWeather API key
   - Check coordinate format (lat, lon)
   - Verify API quota

3. **Workflow Failures**
   - Check n8n execution logs
   - Validate JSON structure
   - Ensure all credentials are set

### Debug Mode

Enable detailed logging by modifying workflow nodes to include:
```javascript
console.log('Debug info:', debugData);
```

## 🔄 Maintenance

- **Weekly**: Review email accuracy and weather predictions
- **Monthly**: Update location patterns based on changes
- **Quarterly**: Check API usage and optimize calls

## 📈 Future Enhancements

- Integration with Google Calendar for event-based clothing
- Machine learning for improved location predictions
- Weather radar integration for precise timing
- Outfit photo suggestions based on style preferences
- Integration with fitness trackers for activity-based recommendations

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section
2. Review n8n execution logs
3. Validate all environment variables
4. Test API connectivity

## 📜 License

This project is provided as-is for personal use. Customize and modify as needed for your specific requirements.

---

🌤️ **Start your day perfectly dressed for any weather!** 🌤️