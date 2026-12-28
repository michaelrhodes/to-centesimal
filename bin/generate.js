var fs = require('fs')
var path = require('path')
var symbols = require('currency-symbol-map/map')
var unique = require('array-unique')
var esc = require('escape-regexp')

symbols.GHC = '₵'
symbols.BGN = [symbols.BGN, 'ЛВ']
symbols.AED = 'AED'
symbols.CHF = [symbols.CHF, 'Fr']

var noncents = (function () {
  var noncents = ['\\.', '[A-Z]+\\\$']
  var symbol
  for (var currency in symbols) {
    symbol = symbols[currency]
    if (symbols.hasOwnProperty(currency) && !!symbol) {
      [].concat(symbol).forEach(function (symbol) {
        noncents.push(esc(symbol))
      })
    }
  }
  return new RegExp('^[0-9\.]*('
    + unique(noncents).join('|') +
  ')[0-9\.]*$')
})()

fs.writeFileSync(
  path.join(__dirname, '../pattern.js'),
  'module.exports = ' + noncents
)
