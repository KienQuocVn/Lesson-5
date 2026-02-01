const courseData = [
    {
      courseId: 101,
      courseName: "Database Systems",
      category: "Computer Science",
      credits: 3,
      instructor: { name: "Dr. Nguyen Van B", email: "nguyenvanb@university.edu" },
      students: [
        { studentId: 1, name: "Tran Van A", score: 8.5 },
        { studentId: 2, name: "Le Thi B", score: 7.0 },
        { studentId: 3, name: "Nguyen Van C", score: 6.5 }
      ],
      startDate: new Date("2024-09-01"),
      isActive: true
    },
    {
      courseId: 102,
      courseName: "Web Development",
      category: "Computer Science",
      credits: 4,
      instructor: { name: "Dr. Tran Van D", email: "tranvand@university.edu" },
      students: [
        { studentId: 4, name: "Tran Van A", score: 9.0 },
        { studentId: 5, name: "Pham Thi E", score: 8.0 },
        { studentId: 6, name: "Le Van F", score: 7.5 }
      ],
      startDate: new Date("2023-12-01"),
      isActive: true
    },
    {
      courseId: 103,
      courseName: "Machine Learning",
      category: "Computer Science",
      credits: 5,
      instructor: { name: "Dr. Le Thi G", email: "lethig@university.edu" },
      students: [
        { studentId: 2, name: "Le Thi B", score: 6.0 },
        { studentId: 7, name: "Hoang Van H", score: 8.5 },
        { studentId: 8, name: "Nguyen Thi I", score: 9.0 }
      ],
      startDate: new Date("2024-02-15"),
      isActive: true
    },
    {
      courseId: 104,
      courseName: "Marketing Fundamentals",
      category: "Business",
      credits: 3,
      instructor: { name: "Prof. Pham Van K", email: "phamvank@university.edu" },
      students: [
        { studentId: 9, name: "Tran Thi L", score: 7.5 },
        { studentId: 10, name: "Le Van M", score: 8.0 },
        { studentId: 11, name: "Nguyen Van N", score: 6.5 }
      ],
      startDate: new Date("2024-03-01"),
      isActive: true
    },
    {
      courseId: 105,
      courseName: "Financial Accounting",
      category: "Business",
      credits: 4,
      instructor: { name: "Dr. Hoang Thi O", email: "hoangthio@university.edu" },
      students: [
        { studentId: 12, name: "Pham Van P", score: 5.5 },
        { studentId: 13, name: "Tran Thi Q", score: 7.0 },
        { studentId: 14, name: "Le Van R", score: 6.0 }
      ],
      startDate: new Date("2023-11-20"),
      isActive: false
    },
    {
      courseId: 106,
      courseName: "Graphic Design",
      category: "Design",
      credits: 3,
      instructor: { name: "Ms. Nguyen Thi S", email: "nguyenthis@university.edu" },
      students: [
        { studentId: 15, name: "Hoang Van T", score: 9.5 },
        { studentId: 16, name: "Tran Van U", score: 8.5 },
        { studentId: 17, name: "Le Thi V", score: 7.5 }
      ],
      startDate: new Date("2024-01-10"),
      isActive: true
    },
    {
      courseId: 107,
      courseName: "UI/UX Design",
      category: "Design",
      credits: 4,
      instructor: { name: "Mr. Pham Van W", email: "phamvanw@university.edu" },
      students: [
        { studentId: 18, name: "Nguyen Van X", score: 8.0 },
        { studentId: 19, name: "Tran Thi Y", score: 9.0 },
        { studentId: 20, name: "Le Van Z", score: 7.0 }
      ],
      startDate: new Date("2024-04-01"),
      isActive: true
    },
    {
      courseId: 108,
      courseName: "Cloud Computing",
      category: "Computer Science",
      credits: 5,
      instructor: { name: "Dr. Hoang Van AA", email: "hoangvanaa@university.edu" },
      students: [
        { studentId: 21, name: "Pham Thi BB", score: 8.5 },
        { studentId: 22, name: "Tran Van CC", score: 9.5 },
        { studentId: 23, name: "Le Thi DD", score: 7.5 }
      ],
      startDate: new Date("2024-05-15"),
      isActive: true
    },
    {
      courseId: 109,
      courseName: "Business Strategy",
      category: "Business",
      credits: 2,
      instructor: { name: "Prof. Nguyen Van EE", email: "nguyenvanee@university.edu" },
      students: [
        { studentId: 24, name: "Hoang Thi FF", score: 6.5 },
        { studentId: 25, name: "Tran Van GG", score: 7.5 },
        { studentId: 26, name: "Le Thi HH", score: 5.0 }
      ],
      startDate: new Date("2023-10-01"),
      isActive: false
    },
    {
      courseId: 110,
      courseName: "Old Course Without Students",
      category: "Design",
      credits: 2,
      instructor: { name: "Dr. Empty Course", email: "empty@university.edu" },
      students: [],
      startDate: new Date("2023-08-01"),
      isActive: false
    }
  ];
  
  module.exports = courseData;