import { BookOpen, Play, CheckCircle, Clock, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/Layout/BackButton";

export default function TradingCourses() {
  const courses = [
    {
      id: 1,
      title: "Introduction to Stock Trading",
      description: "Learn the basics of stock market trading",
      duration: "2 hours",
      level: "Beginner",
      progress: 100,
      completed: true,
      rating: 4.8,
      lessons: 12,
      completedLessons: 12,
    },
    {
      id: 2,
      title: "Technical Analysis Fundamentals",
      description: "Master chart patterns and technical indicators",
      duration: "4 hours",
      level: "Intermediate",
      progress: 75,
      completed: false,
      rating: 4.9,
      lessons: 18,
      completedLessons: 14,
    },
    {
      id: 3,
      title: "Risk Management Strategies",
      description: "Protect your capital with proper risk management",
      duration: "3 hours",
      level: "Intermediate",
      progress: 0,
      completed: false,
      rating: 4.7,
      lessons: 15,
      completedLessons: 0,
    },
    {
      id: 4,
      title: "Options Trading Basics",
      description: "Introduction to options and derivatives",
      duration: "5 hours",
      level: "Advanced",
      progress: 0,
      completed: false,
      rating: 4.6,
      lessons: 20,
      completedLessons: 0,
    },
    {
      id: 5,
      title: "Portfolio Management",
      description: "Build and manage a diversified portfolio",
      duration: "6 hours",
      level: "Advanced",
      progress: 0,
      completed: false,
      rating: 4.8,
      lessons: 25,
      completedLessons: 0,
    },
    {
      id: 6,
      title: "Day Trading Strategies",
      description: "Short-term trading techniques and strategies",
      duration: "4 hours",
      level: "Expert",
      progress: 0,
      completed: false,
      rating: 4.5,
      lessons: 16,
      completedLessons: 0,
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-orange-100 text-orange-800";
      case "Expert":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 flex items-center gap-4">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold">Trading Courses</h1>
            <p className="text-sm text-muted-foreground">Enhance your trading skills</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Progress Overview */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Your Progress</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">1</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-warning">1</p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-muted-foreground">Available</p>
            </div>
          </div>
        </Card>

        {/* Courses List */}
        <div className="space-y-4">
          {courses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{course.title}</h3>
                      {course.completed && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                      {course.progress > 0 && !course.completed && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          <Clock className="h-3 w-3 mr-1" />
                          In Progress
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{course.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        {course.rating}
                      </div>
                      <Badge variant="outline" className={getLevelColor(course.level)}>
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                </div>

                {course.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.completedLessons}/{course.lessons} lessons</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                )}

                <div className="flex gap-2">
                  {course.completed ? (
                    <Button variant="outline" className="flex-1">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Review Course
                    </Button>
                  ) : course.progress > 0 ? (
                    <Button className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Continue Learning
                    </Button>
                  ) : (
                    <Button className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start Course
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <BookOpen className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Learning Path */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Recommended Learning Path</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">Introduction to Stock Trading</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Technical Analysis Fundamentals</p>
                <p className="text-sm text-muted-foreground">In Progress - 75%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
              <div>
                <p className="font-medium text-muted-foreground">Risk Management Strategies</p>
                <p className="text-sm text-muted-foreground">Next up</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
