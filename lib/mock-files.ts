export interface DataFile {
  id: string
  name: string
  date: string // YYYY-MM-DD
  year: number
  month: number
  day: number
  size: number // bytes
  type: string
}

function formatDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function randomSize(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function generateMockFiles(): DataFile[] {
  const files: DataFile[] = []
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth() + 1
  const currentDay = currentDate.getDate()

  // Gera arquivos para os últimos 2 anos + ano atual
  for (let year = currentYear - 1; year <= currentYear; year++) {
    const maxMonth = year === currentYear ? currentMonth : 12

    for (let month = 1; month <= maxMonth; month++) {
      const maxDay = year === currentYear && month === currentMonth
        ? currentDay - 1 // Não inclui o dia atual
        : getDaysInMonth(year, month)

      for (let day = 1; day <= maxDay; day++) {
        const date = formatDate(year, month, day)
        files.push({
          id: `${date}`,
          name: `dados_solarimetricos_${date}.csv`,
          date,
          year,
          month,
          day,
          size: randomSize(80 * 1024, 400 * 1024), // 80KB a 400KB
          type: "CSV",
        })
      }
    }
  }

  return files.sort((a, b) => b.date.localeCompare(a.date))
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
]
