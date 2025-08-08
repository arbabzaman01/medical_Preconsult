"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Calendar as CalendarIcon, CheckCircle, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar" // shadcn calendar

interface DOBStepProps {
  value: string
  onChange: (value: string) => void
  onNext: () => void
  onBack: () => void
}

export function DOBStep({ value, onChange, onNext, onBack }: DOBStepProps) {
  const [date, setDate] = useState<Date | undefined>(value ? parseDate(value) : undefined)

  const isValid = /^\d{2}\/\d{2}\/\d{4}$/.test(value)

  function parseDate(val: string): Date | undefined {
    const [dd, mm, yyyy] = val.split("/")
    const parsed = new Date(`${yyyy}-${mm}-${dd}`)
    return isNaN(parsed.getTime()) ? undefined : parsed
  }

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      const formatted = format(date, "dd/MM/yyyy")
      onChange(formatted)
      setDate(date)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-purple-100 text-purple-700">
            Personal Information
          </Badge>
          <span className="text-sm text-gray-600">Step 2 of 3</span>
        </div>
        <Progress value={66} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
              <CalendarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl text-gray-800">What's your date of birth?</CardTitle>
              <p className="text-gray-600">Please use DD/MM/YYYY format</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dob" className="text-sm font-medium text-gray-700">
              Date of Birth
            </Label>
            <div className="relative">
              <Input
                id="dob"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="DD/MM/YYYY"
                className={`text-lg p-4 pr-12 ${
                  value ? (isValid ? "border-green-300 bg-green-50" : "border-red-300 bg-red-50") : "border-gray-200"
                }`}
              />
              <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                {value && (
                  <>
                    {isValid ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    )}
                  </>
                )}
              </div>

              {/* Calendar Button */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-600"
                  >
                    <CalendarIcon className="w-5 h-5" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  side="bottom"
                  align="end"
                  className="w-auto p-2 shadow-lg border rounded-xl bg-white max-h-[260px] overflow-y-auto z-50"
                ><Calendar
  mode="single"
  selected={date}
  onSelect={handleDateSelect}
  initialFocus
  className="rounded-md"
  captionLayout="dropdown"
  fromYear={1900}
  toYear={new Date().getFullYear()} // latest year tak allowed
/>




                </PopoverContent>
              </Popover>
            </div>

            <p className="text-sm text-gray-500">Example: 15/03/1990</p>
            {value && !isValid && (
              <p className="text-sm text-red-600">Please enter date in DD/MM/YYYY format</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          onClick={onBack}
          variant="outline"
          size="lg"
          className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-xl bg-transparent"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>

        <Button
          onClick={onNext}
          disabled={!isValid}
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
        >
          Next Question
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  )
}
