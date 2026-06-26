/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types';
import { FadeIn } from './FadeIn';
import { Plus, Trash2, Search, Award, Users, Percent, ShieldCheck, Grid, List, Sparkles } from 'lucide-react';

const SEED_STUDENTS: Student[] = [
  {
    id: 's-1',
    rollNumber: '101',
    name: 'Sarah Jenkins',
    marks: 94,
    course: 'Maths',
    avatarColor: 'from-[#B600A8] to-[#7621B0]',
    createdAt: Date.now() - 100000,
  },
  {
    id: 's-2',
    rollNumber: '102',
    name: 'Alex Rivera',
    marks: 88,
    course: 'Physics',
    avatarColor: 'from-[#7621B0] to-[#BE4C00]',
    createdAt: Date.now() - 80000,
  },
  {
    id: 's-3',
    rollNumber: '103',
    name: 'David Kim',
    marks: 72,
    course: 'Frontend',
    avatarColor: 'from-[#BE4C00] to-[#B600A8]',
    createdAt: Date.now() - 60000,
  },
];

const RENDER_COURSES = [
  'Maths',
  'Physics',
  'Frontend',
  'DSA',
];

export const StudentPortalSection: React.FC = () => {
  // Load initial students from localStorage or use SEED_STUDENTS
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('jack_students');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return SEED_STUDENTS;
      }
    }
    return SEED_STUDENTS;
  });

  // Form State
  const [rollNumber, setRollNumber] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [course, setCourse] = useState(RENDER_COURSES[0]);

  // Validation Errors state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [successMsg, setSuccessMsg] = useState('');

  // Dashboard filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'excellence' | 'pass' | 'fail'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Save to localStorage when students list changes
  useEffect(() => {
    localStorage.setItem('jack_students', JSON.stringify(students));
  }, [students]);

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    // Validate Roll Number
    const trimmedRoll = rollNumber.trim();
    if (!trimmedRoll) {
      newErrors.rollNumber = 'Roll number is required.';
    } else if (!/^\d+$/.test(trimmedRoll)) {
      newErrors.rollNumber = 'Must be a positive integer.';
    } else if (students.some((s) => s.rollNumber === trimmedRoll)) {
      newErrors.rollNumber = 'Roll number already exists.';
    }

    // Validate Name
    const trimmedName = name.trim();
    if (!trimmedName) {
      newErrors.name = 'Student name is required.';
    } else if (trimmedName.length < 3) {
      newErrors.name = 'Name must be at least 3 characters.';
    }

    // Validate Marks
    const marksVal = parseFloat(marks);
    if (!marks.trim()) {
      newErrors.marks = 'Marks are required.';
    } else if (isNaN(marksVal) || marksVal < 0 || marksVal > 100) {
      newErrors.marks = 'Marks must be a number between 0 and 100.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccessMsg('');
      return;
    }

    // Generate random styling elements for the student avatar card
    const gradients = [
      'from-[#B600A8] to-[#7621B0]',
      'from-[#7621B0] to-[#BE4C00]',
      'from-[#BE4C00] to-[#B600A8]',
      'from-[#00B6A8] to-[#7621B0]',
    ];
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

    const newStudent: Student = {
      id: `student-${Date.now()}`,
      rollNumber: trimmedRoll,
      name: trimmedName,
      marks: Math.round(marksVal),
      course,
      avatarColor: randomGradient,
      createdAt: Date.now(),
    };

    setStudents([newStudent, ...students]);
    setErrors({});
    setSuccessMsg(`Successfully registered ${trimmedName}!`);
    
    // Clear Form inputs
    setRollNumber('');
    setName('');
    setMarks('');
    setCourse(RENDER_COURSES[0]);

    // Clear success message after 3 seconds
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  // Delete Record
  const handleDelete = (id: string, sName: string) => {
    setStudents(students.filter((s) => s.id !== id));
    setSuccessMsg(`Removed record for ${sName}.`);
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);
  };

  // Filters logic
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.includes(searchQuery) ||
      student.course.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterType === 'excellence') {
      return matchesSearch && student.marks >= 85;
    }
    if (filterType === 'pass') {
      return matchesSearch && student.marks >= 40;
    }
    if (filterType === 'fail') {
      return matchesSearch && student.marks < 40;
    }
    return matchesSearch;
  });

  // Statistics Calculations
  const totalStudents = students.length;
  const averageMarks = totalStudents
    ? Math.round(students.reduce((acc, curr) => acc + curr.marks, 0) / totalStudents)
    : 0;
  const excellenceCount = students.filter((s) => s.marks >= 85).length;

  return (
    <section
      id="student-portal"
      className="relative min-h-screen w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Dynamic Background mesh/glowing orb elements for maximalism & glassmorphism vibe */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#B600A8]/10 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#7621B0]/10 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-10 z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
          <div>
            <FadeIn delay={0} y={30} duration={0.6}>
              <span className="text-[#B600A8] font-semibold uppercase tracking-widest text-sm flex items-center justify-center md:justify-start gap-2 mb-2">
                <Sparkles className="w-4 h-4 animate-pulse" /> Academy Submissions Portal
              </span>
            </FadeIn>
            <FadeIn delay={0.1} y={30} duration={0.7}>
              <h2 className="hero-heading font-black uppercase text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[70px] leading-none tracking-tight">
                Student Portal
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} y={20} duration={0.7} className="mt-4 md:mt-0 text-gray-400 font-light text-sm max-w-[320px]">
            Manage, rank, and track student render marks and modeling submissions for Jack's 3D Bootcamp.
          </FadeIn>
        </div>

        {/* Dashboard Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FadeIn delay={0.1} y={20} duration={0.6} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex items-center justify-between shadow-2xl">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/50">Registered students</p>
              <h3 className="text-4xl font-bold text-white mt-1">{totalStudents}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#B600A8]/20 flex items-center justify-center text-[#B600A8]">
              <Users className="w-6 h-6" />
            </div>
          </FadeIn>

          <FadeIn delay={0.2} y={20} duration={0.6} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex items-center justify-between shadow-2xl">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/50">Average Class Marks</p>
              <h3 className="text-4xl font-bold text-white mt-1">{averageMarks}%</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#7621B0]/20 flex items-center justify-center text-[#7621B0]">
              <Percent className="w-6 h-6" />
            </div>
          </FadeIn>

          <FadeIn delay={0.3} y={20} duration={0.6} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex items-center justify-between shadow-2xl">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/50">Excellence Status</p>
              <h3 className="text-4xl font-bold text-white mt-1">{excellenceCount} <span className="text-xs text-gray-400 font-normal">(&gt;=85%)</span></h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#BE4C00]/20 flex items-center justify-center text-[#BE4C00]">
              <Award className="w-6 h-6" />
            </div>
          </FadeIn>
        </div>

        {/* Layout split: Form and Table/Grid display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Glassmorphic Entry Form */}
          <div className="lg:col-span-4 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-[35px] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
            {/* Glossy corner highlight */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
            
            <h3 className="text-xl font-bold text-[#D7E2EA] mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#B600A8]" /> Record Student Details
            </h3>

            {/* Validation Feedback Notifications */}
            <AnimatePresence mode="wait">
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-2xl p-4 text-xs mb-5 flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              {/* Roll Number Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60">
                  Roll Number
                </label>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => {
                    setRollNumber(e.target.value);
                    if (errors.rollNumber) setErrors({ ...errors, rollNumber: '' });
                  }}
                  placeholder="e.g. 104"
                  className={`w-full bg-[#121212]/50 border rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 text-sm ${
                    errors.rollNumber ? 'border-red-500/60 focus:ring-red-500/40' : 'border-white/10 focus:ring-[#B600A8]/40'
                  }`}
                />
                {errors.rollNumber && (
                  <span className="text-[11px] text-red-400 mt-1 pl-1 font-light">{errors.rollNumber}</span>
                )}
              </div>

              {/* Name Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="e.g. Jane Doe"
                  className={`w-full bg-[#121212]/50 border rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 text-sm ${
                    errors.name ? 'border-red-500/60 focus:ring-red-500/40' : 'border-white/10 focus:ring-[#B600A8]/40'
                  }`}
                />
                {errors.name && (
                  <span className="text-[11px] text-red-400 mt-1 pl-1 font-light">{errors.name}</span>
                )}
              </div>

              {/* Marks Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60">
                  Marks Received (%)
                </label>
                <input
                  type="number"
                  value={marks}
                  onChange={(e) => {
                    setMarks(e.target.value);
                    if (errors.marks) setErrors({ ...errors, marks: '' });
                  }}
                  placeholder="0 - 100"
                  className={`w-full bg-[#121212]/50 border rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all duration-300 text-sm ${
                    errors.marks ? 'border-red-500/60 focus:ring-red-500/40' : 'border-white/10 focus:ring-[#B600A8]/40'
                  }`}
                  min="0"
                  max="100"
                />
                {errors.marks && (
                  <span className="text-[11px] text-red-400 mt-1 pl-1 font-light">{errors.marks}</span>
                )}
              </div>

              {/* Course Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60">
                  Subject
                </label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#B600A8]/40 transition-all duration-300 text-sm cursor-pointer"
                >
                  {RENDER_COURSES.map((subject) => (
                    <option key={subject} value={subject} className="bg-[#0C0C0C]">
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full relative overflow-hidden rounded-2xl py-3 px-4 font-bold text-white uppercase tracking-widest text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                style={{
                  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow: '0px 4px 10px rgba(181, 1, 167, 0.25)',
                }}
              >
                Register Submission
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: Interactive Board Listing */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Control Panel: Search & Filter Toggles */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-md">
              {/* Search Bar */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7E2EA]/40" />
                <input
                  type="text"
                  placeholder="Search name, roll, project..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#121212]/50 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#B600A8]"
                />
              </div>

              {/* Status Filter */}
              <div className="flex gap-1 bg-[#0C0C0C]/80 border border-white/5 p-1 rounded-xl w-full md:w-auto">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'excellence', label: 'Top Class' },
                  { id: 'pass', label: 'Pass' },
                  { id: 'fail', label: 'Low Score' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFilterType(item.id as any)}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-[10px] uppercase font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                      filterType === item.id
                        ? 'bg-gradient-to-r from-[#B600A8] to-[#7621B0] text-white shadow-md'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* View Toggle */}
              <div className="flex gap-1 border border-white/5 bg-[#0C0C0C]/80 p-1 rounded-xl hidden sm:flex">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#D7E2EA]/10 text-white' : 'text-gray-500 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
                    viewMode === 'table' ? 'bg-[#D7E2EA]/10 text-white' : 'text-gray-500 hover:text-white'
                  }`}
                  title="Table View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* List Output rendering */}
            <AnimatePresence mode="popLayout">
              {filteredStudents.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white/5 border border-dashed border-white/10 rounded-[35px] p-12 text-center text-gray-500 flex flex-col items-center justify-center gap-3 backdrop-blur-md"
                >
                  <Users className="w-8 h-8 opacity-20" />
                  <p className="text-sm font-light">No records match the current filter or search criteria.</p>
                </motion.div>
              ) : viewMode === 'grid' ? (
                /* GRID VIEW CONTAINER */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {filteredStudents.map((student) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, y: 30 }}
                      transition={{ duration: 0.3 }}
                      key={student.id}
                      className="bg-white/5 border border-white/10 rounded-[30px] p-5 backdrop-blur-md flex flex-col justify-between gap-4 shadow-lg hover:border-white/25 transition-all duration-300 relative group overflow-hidden"
                    >
                      {/* Interactive glow effect behind active student card */}
                      <div className="absolute -bottom-20 -left-20 w-36 h-36 bg-white/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      <div className="flex justify-between items-start gap-2 relative z-10">
                        {/* Roll number badge & student info */}
                        <div className="flex gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${student.avatarColor || 'from-[#B600A8] to-[#7621B0]'} flex items-center justify-center font-bold text-white text-xs shadow-md`}>
                            #{student.rollNumber}
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-base leading-tight group-hover:text-[#B600A8] transition-colors duration-300">
                              {student.name}
                            </h4>
                            <p className="text-xs text-gray-500 font-light mt-0.5">{student.course}</p>
                          </div>
                        </div>

                        {/* Marks Circle Indicator */}
                        <div className="text-right">
                          <div className={`text-xl font-black ${
                            student.marks >= 85 ? 'text-green-400' : student.marks >= 40 ? 'text-[#D7E2EA]' : 'text-red-400'
                          }`}>
                            {student.marks}%
                          </div>
                          <span className="text-[9px] uppercase tracking-wider text-gray-500">Render score</span>
                        </div>
                      </div>

                      {/* Score Quality Bar representation */}
                      <div className="w-full relative z-10">
                        <div className="flex justify-between items-center text-[10px] text-gray-500 mb-1 font-light">
                          <span>Quality Progress</span>
                          <span className="font-semibold text-white">
                            {student.marks >= 85 ? 'Excellence' : student.marks >= 40 ? 'Passing' : 'Needs Work'}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[#121212] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${student.marks}%` }}
                            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              student.marks >= 85 ? 'bg-green-400' : student.marks >= 40 ? 'bg-gradient-to-r from-[#B600A8] to-[#7621B0]' : 'bg-red-400'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Card Action footer bar */}
                      <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-1 relative z-10">
                        <span className="text-[9px] text-gray-600 font-light">
                          Logged: {new Date(student.createdAt).toLocaleDateString()}
                        </span>
                        
                        <button
                          onClick={() => handleDelete(student.id, student.name)}
                          className="text-gray-500 hover:text-red-400 transition-colors duration-200 flex items-center gap-1 text-xs cursor-pointer"
                          title="Delete student record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="text-[10px] uppercase font-semibold tracking-wider">Delete</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                /* TABLE VIEW CONTAINER */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md shadow-2xl"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs text-white">
                      <thead className="bg-white/10 text-[#D7E2EA]/60 uppercase tracking-widest text-[9px] font-bold border-b border-white/10">
                        <tr>
                          <th className="py-4 px-5">Roll No.</th>
                          <th className="py-4 px-5">Student Name</th>
                          <th className="py-4 px-5">Subject</th>
                          <th className="py-4 px-5">Marks</th>
                          <th className="py-4 px-5">Status</th>
                          <th className="py-4 px-5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredStudents.map((student) => (
                          <motion.tr
                            layout
                            key={student.id}
                            className="hover:bg-white/5 transition-colors duration-200"
                          >
                            <td className="py-3.5 px-5 font-bold text-[#B600A8]">#{student.rollNumber}</td>
                            <td className="py-3.5 px-5 font-bold text-[#D7E2EA]">{student.name}</td>
                            <td className="py-3.5 px-5 text-gray-400">{student.course}</td>
                            <td className="py-3.5 px-5 font-black text-sm">{student.marks}%</td>
                            <td className="py-3.5 px-5">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-wider ${
                                student.marks >= 85
                                  ? 'bg-green-500/10 text-green-400 border border-green-500/25'
                                  : student.marks >= 40
                                  ? 'bg-[#B600A8]/10 text-[#B600A8] border border-[#B600A8]/25'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/25'
                              }`}>
                                {student.marks >= 85 ? 'Excellence' : student.marks >= 40 ? 'Passed' : 'Fail'}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <button
                                onClick={() => handleDelete(student.id, student.name)}
                                className="text-gray-500 hover:text-red-400 transition-colors duration-200 cursor-pointer p-1 rounded hover:bg-red-500/5 inline-flex"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
