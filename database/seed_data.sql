-- =====================================================================
-- AI-Powered Student Query Chatbot for Educational Institutions
-- Comprehensive Seed Data Script
-- =====================================================================

USE `student_chatbot_db`;

-- 1. Departments Seed Data
INSERT INTO `departments` (`id`, `code`, `name`, `head_of_department`, `contact_email`, `contact_phone`, `building_location`) VALUES
(1, 'CSE', 'Computer Science & Engineering', 'Dr. Ramesh Sharma', 'hod.cse@institution.edu', '+91-9876543210', 'Tech Block A, Floor 3'),
(2, 'ECE', 'Electronics & Communication', 'Dr. Anita Roy', 'hod.ece@institution.edu', '+91-9876543211', 'Science Block B, Floor 2'),
(3, 'MECH', 'Mechanical Engineering', 'Dr. Vikram Patel', 'hod.mech@institution.edu', '+91-9876543212', 'Workshop Complex, Ground Floor'),
(4, 'CIVIL', 'Civil Engineering', 'Dr. Sunita Rao', 'hod.civil@institution.edu', '+91-9876543213', 'Main Building, Floor 1'),
(5, 'MBA', 'Management Studies', 'Dr. Rajesh Gupta', 'hod.mba@institution.edu', '+91-9876543214', 'Management Wing, Floor 4');

-- 2. Courses Seed Data
INSERT INTO `courses` (`id`, `department_id`, `course_code`, `title`, `degree_level`, `duration_years`, `total_semesters`, `annual_fee`) VALUES
(1, 1, 'BTECH-CSE', 'B.Tech in Computer Science and Engineering', 'Undergraduate', 4, 8, 125000.00),
(2, 1, 'MTECH-CSE', 'M.Tech in Computer Science and Engineering', 'Postgraduate', 2, 4, 95000.00),
(3, 2, 'BTECH-ECE', 'B.Tech in Electronics & Communication', 'Undergraduate', 4, 8, 115000.00),
(4, 3, 'BTECH-MECH', 'B.Tech in Mechanical Engineering', 'Undergraduate', 4, 8, 110000.00),
(5, 5, 'MBA-GEN', 'Master of Business Administration', 'Postgraduate', 2, 4, 140000.00);

-- 3. Faculty Seed Data
INSERT INTO `faculty` (`id`, `department_id`, `full_name`, `designation`, `email`, `phone`, `office_hours`, `cabin_number`) VALUES
(1, 1, 'Dr. Alan Turing', 'Professor & AI Lead', 'alan.turing@institution.edu', '+91-9988776655', 'Mon-Wed 2:00 PM - 4:00 PM', 'A-301'),
(2, 1, 'Prof. Grace Hopper', 'Associate Professor (Data Structures)', 'grace.hopper@institution.edu', '+91-9988776656', 'Tue-Thu 10:00 AM - 12:00 PM', 'A-305'),
(3, 2, 'Dr. Nikola Tesla', 'Professor (Signals & Systems)', 'nikola.tesla@institution.edu', '+91-9988776657', 'Wed-Fri 3:00 PM - 5:00 PM', 'B-202'),
(4, 5, 'Dr. Philip Kotler', 'Professor (Marketing Management)', 'philip.kotler@institution.edu', '+91-9988776658', 'Mon-Fri 11:00 AM - 1:00 PM', 'M-402');

-- 4. Admins Seed Data (Password hash corresponds to default bcrypt hashed password: 'admin123')
INSERT INTO `admins` (`id`, `username`, `full_name`, `email`, `password_hash`, `role`) VALUES
(1, 'admin', 'System Administrator', 'admin@institution.edu', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Super Admin'),
(2, 'academic_admin', 'Academic Coordinator', 'academic@institution.edu', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Academic Admin');

-- 5. Students Seed Data (Password hash corresponds to default bcrypt hashed password: 'student123')
INSERT INTO `students` (`id`, `roll_number`, `full_name`, `email`, `password_hash`, `department_id`, `course_id`, `current_semester`, `attendance_percentage`) VALUES
(1, '2023CSE001', 'Rahul Verma', 'student@institution.edu', '$2b$12$w3dJvH18w4O4q4X26y1s.eSg5q2j12k91kXm11w12a13b14c15d16', 1, 1, 6, 88.50),
(2, '2023CSE002', 'Priya Sharma', 'priya.sharma@institution.edu', '$2b$12$w3dJvH18w4O4q4X26y1s.eSg5q2j12k91kXm11w12a13b14c15d16', 1, 1, 6, 92.00),
(3, '2023ECE015', 'Amit Kumar', 'amit.kumar@institution.edu', '$2b$12$w3dJvH18w4O4q4X26y1s.eSg5q2j12k91kXm11w12a13b14c15d16', 2, 3, 4, 76.20);

-- 6. FAQs Seed Data
INSERT INTO `faqs` (`category`, `question`, `answer`, `tags`) VALUES
('Admissions', 'What are the eligibility criteria for B.Tech CSE admissions?', 'Candidates must have passed 10+2 with Physics, Mathematics, and Chemistry/Computer Science with a minimum of 60% aggregate marks and a valid score in state/national engineering entrance examinations.', 'admissions,btech,cse,eligibility'),
('Admissions', 'How can I apply for admission?', 'You can apply online through the institution portal (https://admissions.institution.edu) by submitting your academic records, entrance exam scores, and paying the application fee of INR 1000.', 'apply,admission,procedure,portal'),
('Fees', 'What is the annual fee structure for B.Tech programs?', 'The annual tuition fee for B.Tech Computer Science is INR 1,25,000, while B.Tech ECE and MECH are INR 1,15,000 and INR 1,10,000 per year respectively. Exam and hostel fees are billed separately.', 'fees,btech,tuition,cost'),
('Fees', 'What are the installment options for paying tuition fees?', 'Tuition fees can be paid in two equal installments: 50% before the start of the Odd Semester (August) and 50% before the start of the Even Semester (January). Late payment attracts a penalty of INR 100/day.', 'fee payment, installments, due date'),
('Exams', 'What is the minimum attendance required to appear for end-semester examinations?', 'Students must maintain a minimum of 75% attendance in each subject to be eligible to sit for the end-semester final examinations. Attendance between 65%-74% requires medical condonation approval.', 'attendance, exam eligibility, condonation, threshold'),
('Exams', 'When are the mid-term and end-semester exams scheduled?', 'Mid-term examinations are conducted in the 8th week of the semester (October for Odd Sem, March for Even Sem). End-semester exams take place in December and May respectively.', 'exam timetable, mid-term, end-semester, schedule'),
('Attendance', 'How can I check my current subject-wise attendance?', 'Students can view real-time attendance on the Student ERP Portal under "Academic Progress" or through the Student Chatbot profile dashboard.', 'attendance check, erp portal, percentage'),
('Scholarships', 'What scholarships are offered for meritorious students?', 'The institute provides: 1) Merit Scholarship (100% tuition fee waiver for top 5% rankers), 2) Need-cum-Merit Scholarship (up to 50% waiver for annual family income < INR 3 LPA), and 3) Special Women in Tech Grant.', 'scholarship, merit, financial aid, fee waiver'),
('Hostel', 'What amenities are available in the campus hostel?', 'The campus hostels feature 24x7 Wi-Fi connectivity, air-cooled rooms, biometric security, mess providing 4 balanced meals daily, laundry services, indoor sports facilities, and emergency medical support.', 'hostel, room facilities, mess, wifi'),
('Hostel', 'What are the hostel fee details and curfew timings?', 'Annual hostel fee is INR 75,000 including food and laundry. Hostel entry curfew is strictly 9:30 PM on weekdays and 10:00 PM on weekends for all resident students.', 'hostel fee, curfew, timing, rules'),
('Placements', 'What is the placement record and top recruiting companies?', 'The average placement package for CSE/ECE is 8.5 LPA with a peak package of 42 LPA. Major recruiters include Microsoft, Amazon, Infosys, TCS, Wipro, Cognizant, and Deloitte.', 'placements, packages, recruiters, job offers'),
('Placements', 'When does the campus placement drive begin for final year students?', 'Placement drives begin at the start of the 7th semester (August). Pre-placement training workshops commence in the summer break after the 6th semester.', 'campus placement, drive, final year, training'),
('Library', 'What are the library timings and book issue limits?', 'The Central Library is open from 8:00 AM to 10:00 PM on weekdays and 9:00 AM to 5:00 PM on weekends. B.Tech students can borrow up to 4 books for 14 days.', 'library, timings, book issue, borrowing limit'),
('Transport', 'Is bus transport available for day-scholar students?', 'Yes, the institute operates a fleet of AC buses covering 15 major routes across the city. Transport fee is INR 18,000 per academic year.', 'bus, transport, route, day scholar fee'),
('Timetable', 'Where can I download the current semester class timetable?', 'Class timetables are updated at the start of every semester on the official portal notices section and under the Department notice board.', 'timetable, schedule, classes, slot');

-- 7. Notices Seed Data
INSERT INTO `notices` (`title`, `category`, `content`, `target_audience`, `priority`) VALUES
('End Semester Examination Schedule Released', 'Exams', 'The End-Semester theory and practical examinations for B.Tech & MBA (Spring Semester 2026) will commence from May 15, 2026. Hall tickets can be downloaded from May 10.', 'Students', 'High'),
('Annual Sports Meet - Zenith 2026 Registration', 'Events', 'Registrations are now open for Zenith 2026 Sports Meet scheduled from March 20-22. Register your teams at the Student Activity Centre.', 'All', 'Medium'),
('Campus Placement Drive by TechCorp Solutions', 'Placements', 'TechCorp Solutions will conduct an campus drive for CSE/ECE 2026 graduating batch on April 5, 2026. Eligible candidates with CGPA >= 7.0 must register by March 30.', 'Students', 'Urgent'),
('Library Extended Hours for Exam Preparation', 'Library', 'Central Library reading rooms will remain open 24x7 from May 1 to May 30, 2026 for exam preparation.', 'Students', 'Low');
