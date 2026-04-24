"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Download, FileText, ArrowLeft, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { generateMockFiles, formatFileSize, MONTH_NAMES, type DataFile } from "@/lib/mock-files"

const ALL_FILES = generateMockFiles()

function getAvailableYears(files: DataFile[]): number[] {
  return Array.from(new Set(files.map((f) => f.year))).sort((a, b) => b - a)
}

function getAvailableMonths(files: DataFile[], year: number): number[] {
  return Array.from(new Set(files.filter((f) => f.year === year).map((f) => f.month))).sort((a, b) => a - b)
}

function formatDisplayDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-")
  return `${day}/${month}/${year}`
}

function handleDownload(file: DataFile) {
  // Em produção, substituir pela URL real do arquivo
  const csvContent = `data,temperatura_ar,umidade,vento,radiacao_global,radiacao_difusa,radiacao_direta,azimute,elevacao_solar\n${file.date} 00:00:00,25.4,72,2.1,0,0,0,180,0\n${file.date} 06:00:00,22.1,80,1.8,120,45,75,90,15\n${file.date} 12:00:00,31.2,55,3.4,950,180,770,180,75\n${file.date} 18:00:00,28.6,62,2.7,85,30,55,270,10\n`
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = file.name
  link.click()
  URL.revokeObjectURL(url)
}

export function DownloadsPage() {
  const years = useMemo(() => getAvailableYears(ALL_FILES), [])
  const [selectedYear, setSelectedYear] = useState<number>(years[0])
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)
  const [search, setSearch] = useState("")

  const availableMonths = useMemo(() => getAvailableMonths(ALL_FILES, selectedYear), [selectedYear])

  const filteredFiles = useMemo(() => {
    return ALL_FILES.filter((f) => {
      if (f.year !== selectedYear) return false
      if (selectedMonth !== null && f.month !== selectedMonth) return false
      if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [selectedYear, selectedMonth, search])

  function handleYearChange(year: number) {
    setSelectedYear(year)
    setSelectedMonth(null)
  }

  return (
    <div className="min-h-screen bg-background p-3 md:p-4 lg:p-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-3 shrink-0">
            <Image src="/logo-optimized.png" alt="Logo PGERC" width={56} height={56} className="h-12 w-12 md:h-14 md:w-14" priority />
            <Image src="/logo-unilab.png" alt="UNILAB" width={56} height={56} className="h-12 w-12 md:h-14 md:w-14 object-contain" priority />
          </div>
          <div>
            <h1 className="text-lg md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">Estação Solarimétrica</h1>
            <p className="text-xs md:text-sm text-muted-foreground">Download de Dados</p>
            <p className="text-xs text-muted-foreground/70">Campus Auroras, Redenção - CE</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link href="/">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Painel
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Filtros */}
      <Card className="mb-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Filtros</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4 items-end flex-wrap">
          {/* Dropdown de Anos */}
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <label htmlFor="year-select" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Ano
            </label>
            <select
              id="year-select"
              value={selectedYear}
              onChange={(e) => handleYearChange(Number(e.target.value))}
              className="h-9 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {/* Dropdown de Meses */}
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <label htmlFor="month-select" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Mês
            </label>
            <select
              id="month-select"
              value={selectedMonth === null ? "" : selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value === "" ? null : Number(e.target.value))}
              className="h-9 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Todos os Meses</option>
              {availableMonths.map((month) => (
                <option key={month} value={month}>
                  {MONTH_NAMES[month - 1]}
                </option>
              ))}
            </select>
          </div>

          {/* Busca */}
          <div className="flex flex-col gap-1.5 w-full sm:flex-1 sm:w-auto sm:ml-auto">
            <label htmlFor="search-input" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Buscar
            </label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                id="search-input"
                type="text"
                placeholder="Buscar por nome..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 pl-8 pr-8 text-sm rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-52"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Limpar busca"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabela */}
      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">
            Arquivos Disponíveis
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {filteredFiles.length} {filteredFiles.length === 1 ? "arquivo" : "arquivos"}
          </span>
        </CardHeader>
        <CardContent className="p-0">
          {/* Cabeçalho da tabela */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-border bg-muted/40 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Nome do Arquivo</div>
            <div className="col-span-3">Data</div>
            <div className="col-span-2">Tamanho</div>
            <div className="col-span-1 text-right">Baixar</div>
          </div>

          {/* Linhas */}
          {filteredFiles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
              <FileText className="h-10 w-10" />
              <span className="text-sm">Nenhum arquivo encontrado para os filtros selecionados.</span>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredFiles.map((file, index) => (
                <div
                  key={file.id}
                  className="grid grid-cols-12 gap-4 px-6 py-3.5 items-center hover:bg-muted/30 transition-colors group"
                >
                  {/* Número */}
                  <div className="col-span-1 text-sm text-muted-foreground">
                    {index + 1}
                  </div>

                  {/* Nome */}
                  <div className="col-span-5 flex items-center gap-2 min-w-0">
                    <FileText className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm font-medium text-foreground truncate">{file.name}</span>
                  </div>

                  {/* Data */}
                  <div className="col-span-3 text-sm text-muted-foreground">
                    {formatDisplayDate(file.date)}
                  </div>

                  {/* Tamanho */}
                  <div className="col-span-2 text-sm text-muted-foreground">
                    {formatFileSize(file.size)}
                  </div>

                  {/* Botão */}
                  <div className="col-span-1 flex justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 opacity-60 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleDownload(file)}
                      aria-label={`Baixar ${file.name}`}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
