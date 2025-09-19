import React from 'react';
import { CardHoverEffect } from './ui/card-hover-effect';
import { BookOpen, Clock, Bell, BookCheck } from 'lucide-react';
export const Features = () => {
  const features = [{
    title: '24/7 Homework Help',
    description: 'Get assistance with assignments and homework questions anytime, day or night. Never feel stuck again.',
    icon: <Clock className="w-6 h-6" />
  }, {
    title: 'Exam Tips',
    description: 'Receive study guides, practice questions, and exam strategies tailored to your courses and learning style.',
    icon: <BookCheck className="w-6 h-6" />
  }, {
    title: 'Campus Updates',
    description: 'Stay informed about important deadlines, events, and announcements happening around St. Dominic College.',
    icon: <Bell className="w-6 h-6" />
  }, {
    title: 'Personalized Study Plans',
    description: 'Get customized study schedules and resources based on your courses, learning preferences, and goals.',
    icon: <BookOpen className="w-6 h-6" />
  }];
  return <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Designed for <span className="text-[#800000]">Student Success</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            DominiHelper provides the tools and assistance you need to excel in
            your academic journey at St. Dominic College of Asia.
          </p>
        </div>
        <CardHoverEffect items={features} className="max-w-5xl mx-auto" />
      </div>
    </section>;
};