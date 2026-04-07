const { colors } = require('./helpers')
function formatter(obj) {
    if (!obj?.current || !obj?.location) {
        throw new Error('Unexpected response format from API')
    }
    const isDay = obj.current.is_day === 1 ? '☀️' : '🌜'
    let tempC = null
    let tempF = null
    if (obj.current.temp_c > 23) {
        tempC = colors.brightYellow + obj.current.temp_c + colors.reset
        tempF = colors.brightYellow + obj.current.temp_f + colors.reset
    }else if (obj.current.temp_c < 18) {
        tempC = colors.cyan + obj.current.temp_c + colors.reset
        tempF = colors.cyan + obj.current.temp_f + colors.reset
    } else {
        tempC = obj.current.temp_c
        tempF = obj.current.temp_f
    }

    let result = '\nCURRENT WEATHER\n'
    result += '_____________________________\n'
    result += `Location: ${obj.location.name}, ${obj.location.country}\n`
    result += `${isDay} ${obj.location.localtime}\n`
    result += `Current temp: \n`
    result += `   ${tempC} C\n`
    result += `   ${tempF} F\n`
    result += `Condition: ${obj.current.condition.text}\n`

    return result
}

module.exports = formatter