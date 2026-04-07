#! /usr/bin/env node
require('dotenv').config()
const { buildSearchUrl, fetchWeatherData} = require('../src/api')
const formatter = require('../src/formatter')

const [,, city, ...args] = process.argv

async function runProgram(city, lang) {
    if (!city) {
        console.error(` You must provide a city name.`)
        console.log('')
        return
    }
    const searchUrl = buildSearchUrl(city, lang)

    try {
    const data = await fetchWeatherData(searchUrl)

    console.log(formatter(data))
    } catch (error) {
        console.error(error.message)
        process.exit(1)
    }
}

(async () => {
    await runProgram(city, args[0])
})()