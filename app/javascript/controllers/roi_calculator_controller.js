import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "slider",
    "volume",
    "papertrailMonthly",
    "papertrailYear",
    "papertrail2Years",
    "papertrail3Years",
    "savings",
    "breakeven"
  ]

  connect() {
    this.calculate()
  }

  calculate() {
    // Get millions per day from slider (1-1000 range)
    const millionsPerDay = parseInt(this.sliderTarget.value)

    // Calculate actual messages per day
    const messagesPerDay = millionsPerDay * 1000000

    // Update volume display
    if (millionsPerDay < 10) {
      this.volumeTarget.textContent = `${millionsPerDay}M/day`
    } else if (millionsPerDay < 1000) {
      this.volumeTarget.textContent = `${millionsPerDay}M/day`
    } else {
      this.volumeTarget.textContent = `${(millionsPerDay / 1000).toFixed(1)}B/day`
    }

    // Papertrail calculation
    // Average log line: 350 characters
    // 1 GB = 6.6 million 100-character messages (per Papertrail)
    // So for 350 chars, 1 GB = 6.6M / 3.5 = ~1.89M messages
    const messagesPerGB = 6600000 / 3.5 // ~1.89M messages per GB
    const gbPerDay = messagesPerDay / messagesPerGB
    const gbPerMonth = gbPerDay * 30

    // Papertrail: $5 per GB per month
    const papertrailPerMonth = gbPerMonth * 5
    const papertrailPerYear = papertrailPerMonth * 12
    const papertrail2Years = papertrailPerYear * 2
    const papertrail3Years = papertrailPerYear * 3

    // LogBeam: €199 one-time (approximately $215 USD)
    const logbeamCost = 215 // in USD for comparison

    // Calculate savings
    const savings3Years = papertrail3Years - logbeamCost

    // Calculate break even (how many months until LogBeam pays for itself)
    const breakEvenMonths = Math.ceil(logbeamCost / papertrailPerMonth)

    // Update displays
    this.papertrailMonthlyTarget.textContent = `$${this.formatNumber(papertrailPerMonth)}`
    this.papertrailYearTarget.textContent = `$${this.formatNumber(papertrailPerYear)}`
    this.papertrail2YearsTarget.textContent = `$${this.formatNumber(papertrail2Years)}`
    this.papertrail3YearsTarget.textContent = `$${this.formatNumber(papertrail3Years)}`

    if (savings3Years > 0) {
      this.savingsTarget.textContent = `$${this.formatNumber(savings3Years)}`
      this.breakevenTarget.textContent = `Break even in ${breakEvenMonths} month${breakEvenMonths === 1 ? '' : 's'}`
    } else {
      this.savingsTarget.textContent = `$0`
      this.breakevenTarget.textContent = `LogBeam saves money from day one!`
    }
  }

  formatNumber(num) {
    if (num < 1) {
      return num.toFixed(2)
    }
    return Math.round(num).toLocaleString()
  }
}
