import React, {useEffect, useRef} from 'react';
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import {Course, SemesterRecord} from '../types/academic';

// Register required Chart.js components once
Chart.register(
  LineController,
  LineElement,
  PointElement,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
  Legend
);

interface GpaTrendChartProps {
  semesters: SemesterRecord[];
}

/**
 * Chart.js Line & Area Visualization:
 * Compares Semester GPA against Cumulative CGPA across academic terms.
 */
export const GpaTrendChart: React.FC<GpaTrendChartProps> = ({semesters}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: semesters.map((s) => s.semesterCode),
        datasets: [
          {
            label: 'Semester GPA',
            data: semesters.map((s) => s.gpa),
            borderColor: '#4338CA',
            backgroundColor: 'rgba(67, 56, 202, 0.08)',
            borderWidth: 2.5,
            pointBackgroundColor: '#4338CA',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            pointRadius: 4.5,
            pointHoverRadius: 6,
            fill: true,
            tension: 0.28,
          },
          {
            label: 'Cumulative CGPA',
            data: semesters.map((s) => s.cgpa),
            borderColor: '#64748B',
            backgroundColor: 'transparent',
            borderWidth: 2,
            borderDash: [5, 4],
            pointBackgroundColor: '#64748B',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 1.5,
            pointRadius: 3.5,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.28,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              boxHeight: 8,
              color: '#475569',
              font: {
                family: "'DM Sans', sans-serif",
                size: 12,
              },
            },
          },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            padding: 10,
            cornerRadius: 6,
            callbacks: {
              label: (item) =>
                `${item.dataset.label}: ${Number(item.raw).toFixed(2)}`,
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#64748B',
              font: {
                family: "'JetBrains Mono', monospace",
                size: 11,
              },
            },
          },
          y: {
            min: 3.0,
            max: 4.0,
            grid: {
              color: '#E2E8F0',
            },
            ticks: {
              stepSize: 0.2,
              color: '#64748B',
              font: {
                family: "'JetBrains Mono', monospace",
                size: 11,
              },
              callback: (value) => Number(value).toFixed(2),
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [semesters]);

  return (
    <div className="relative h-64 w-full" data-testid="gpa-trend-chart">
      <canvas
        ref={canvasRef}
        aria-label="Semester GPA and Cumulative CGPA progression line chart"
      />
    </div>
  );
};

interface CoursePerformanceChartProps {
  courses: Course[];
}

/**
 * Chart.js Bar Visualization:
 * Compares current-semester course scores (0–100%) across active subjects.
 */
export const CoursePerformanceChart: React.FC<CoursePerformanceChartProps> = ({
  courses,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentCourses = courses.filter((c) => c.semester === 'Current');

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: currentCourses.map((c) => c.code),
        datasets: [
          {
            label: 'Current Score (%)',
            data: currentCourses.map((c) => c.currentScore),
            backgroundColor: currentCourses.map((c) =>
              c.code === 'IMS566' ? '#3730A3' : '#818CF8'
            ),
            borderRadius: 5,
            barPercentage: 0.56,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            padding: 10,
            cornerRadius: 6,
            callbacks: {
              title: (items) => {
                const idx = items[0]?.dataIndex ?? 0;
                const course = currentCourses[idx];
                return course ? `${course.code} · ${course.title}` : '';
              },
              label: (item) => {
                const idx = item.dataIndex;
                const course = currentCourses[idx];
                return `Score: ${item.raw}% (Grade ${course?.letterGrade ?? ''})`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#475569',
              font: {
                family: "'JetBrains Mono', monospace",
                size: 11,
              },
            },
          },
          y: {
            min: 0,
            max: 100,
            grid: {
              color: '#E2E8F0',
            },
            ticks: {
              stepSize: 20,
              color: '#64748B',
              font: {
                family: "'JetBrains Mono', monospace",
                size: 11,
              },
              callback: (value) => `${value}%`,
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [courses]);

  return (
    <div className="relative h-64 w-full" data-testid="course-performance-chart">
      <canvas
        ref={canvasRef}
        aria-label="Current semester course performance bar chart"
      />
    </div>
  );
};
