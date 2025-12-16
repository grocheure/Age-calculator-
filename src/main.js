
import 'js-datepicker/dist/datepicker.min.css'


import datepicker from 'js-datepicker'
import { DateTime } from 'luxon'

// initialize date picker
datepicker('#date-picker', {
  maxDate: new Date(),
  formatter: (input, date) => {
    input.value = DateTime.fromJSDate(date).toFormat('dd/MM/yyyy')
  }
})

// elements
const btn = document.getElementById('calculate')
const result = document.getElementById('result')
const input = document.getElementById('date-picker')

// calculate age
btn.addEventListener('click', () => {
  if (!input.value) {
    result.textContent = 'Please select a date'
    return
  }

  const birth = DateTime.fromFormat(input.value, 'dd/MM/yyyy')
  const now = DateTime.now()

  if (!birth.isValid || birth > now) {
    result.textContent = 'Invalid date'
    return
  }

  const diff = now.diff(birth, ['years', 'months', 'days']).toObject()

  result.textContent =
    `You are ${Math.floor(diff.years)} years, ` +
    `${Math.floor(diff.months)} months, ` +
    `${Math.floor(diff.days)} days old`
})
 