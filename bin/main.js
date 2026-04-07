#! /usr/bin/env node
require('dotenv').config({quiet: true})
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

    const data = await fetchWeatherData(searchUrl)

    console.log(formatter(data))
}

(async () => {
    await runProgram(city, args[0])
})()