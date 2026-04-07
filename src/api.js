
const baseUrl = 'https://api.weatherapi.com/v1/current.json';

async function fetchWeatherData(url) {
    try {
        const res = await fetch(url)
        if (!res.ok) {
            switch (res.status) {
                case 400:
                    throw new Error(' Invalid Request')
                case 401:
                    throw new Error(' Invalid API key')
                case 404: 
                    throw new Error(' City not found')
                case 500:
                    throw new Error(' Server error, try again later')
                default:
                    throw new Error(`   Unexpected error: ${res.status}`)
            }
        }
        
        const data = await res.json()
        if (data.error) throw new Error(data.error.message)

        return data
    } catch (error) {
        throw error
    }
}

function buildSearchUrl(city, langRes='en') {
    if (!process.env.WEATHER_API_KEY) {
        throw new Error('WEATHER_API_KEY is not set. Check your .env file.')
    }
    const url = new URL(baseUrl)

    url.search = new URLSearchParams({
        key: process.env.WEATHER_API_KEY,
        q: city,
        lang: langRes
    })

    return url

}

module.exports = {
    buildSearchUrl,
    fetchWeatherData
}
