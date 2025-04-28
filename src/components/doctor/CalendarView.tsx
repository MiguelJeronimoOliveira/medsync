
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CalendarView = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Logic to handle month navigation
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };
  
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  // Get month name and year
  const monthName = currentMonth.toLocaleString('pt-BR', { month: 'long' });
  const year = currentMonth.getFullYear();
  
  // Get first day of month and total days
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  
  // Get current day
  const today = new Date();
  const isCurrentMonth = today.getMonth() === currentMonth.getMonth() && today.getFullYear() === currentMonth.getFullYear();
  const currentDay = today.getDate();
  
  // Sample appointments - would come from an API in a real app
  const appointments = [
    { day: 3, count: 3 },
    { day: 10, count: 2 },
    { day: 15, count: 4 },
    { day: 22, count: 1 },
    { day: 28, count: 2 },
  ];
  
  // Build calendar grid
  const calendarRows = [];
  const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  
  // Add header row with days of week
  calendarRows.push(
    <tr key="header">
      {daysOfWeek.map(day => (
        <th key={day} className="text-xs font-medium py-2 text-center">
          {day}
        </th>
      ))}
    </tr>
  );
  
  // Build the calendar grid
  let days = [];
  let day = 1;
  
  // Fill initial empty cells
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<td key={`empty-${i}`} className="p-1"></td>);
  }
  
  // Fill days of the month
  while (day <= daysInMonth) {
    // Check if this day has appointments
    const dayAppointment = appointments.find(a => a.day === day);
    const isToday = isCurrentMonth && day === currentDay;
    
    days.push(
      <td key={day} className="p-1">
        <div className={`h-10 rounded-md flex flex-col items-center justify-center text-sm
          ${isToday ? 'bg-primary text-white' : dayAppointment ? 'bg-primary/10 hover:bg-primary/20' : 'hover:bg-gray-100'} 
          ${dayAppointment ? 'cursor-pointer' : ''}`}
        >
          <div>{day}</div>
          {dayAppointment && (
            <div className="text-xs font-medium text-primary-foreground/80">
              {dayAppointment.count} {dayAppointment.count === 1 ? 'consulta' : 'consultas'}
            </div>
          )}
        </div>
      </td>
    );
    
    // Start a new row after Saturday (6)
    if ((firstDayOfMonth + day - 1) % 7 === 6 || day === daysInMonth) {
      // Fill remaining empty cells in the last row
      if (day === daysInMonth) {
        const remainingCells = 7 - ((firstDayOfMonth + daysInMonth) % 7);
        if (remainingCells < 7) {
          for (let i = 0; i < remainingCells; i++) {
            days.push(<td key={`empty-end-${i}`} className="p-1"></td>);
          }
        }
      }
      
      calendarRows.push(<tr key={day}>{days}</tr>);
      days = [];
    }
    
    day++;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Calendário de Consultas</CardTitle>
            <CardDescription>
              Visão mensal da sua agenda
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-2 text-center font-medium text-lg capitalize">
          {monthName} {year}
        </div>
        <div className="overflow-auto">
          <table className="w-full border-collapse">
            <tbody>
              {calendarRows}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-muted-foreground text-right">
          <span className="inline-block mr-3">
            <span className="inline-block w-3 h-3 rounded-full bg-primary mr-1"></span> Hoje
          </span>
          <span className="inline-block">
            <span className="inline-block w-3 h-3 rounded-full bg-primary/10 mr-1"></span> Com consultas
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default CalendarView;
