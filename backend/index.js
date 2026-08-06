const express = require('express');
const cors = require('cors');
const { courses, categories, localize, localizeCourse } = require('./data/courses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Get all courses with optional filters
app.get('/api/courses', (req, res) => {
  const { category, search, level, sort, page = 1, limit = 12, lang = 'fa' } = req.query;
  let filtered = [...courses];

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(c => c.category === category);
  }

  // Search by title or tags
  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(c => {
      const title = localize(c.title, lang).toLowerCase();
      const short = localize(c.shortDescription, lang).toLowerCase();
      const tags = localize(c.tags, lang);
      const tagsStr = Array.isArray(tags) ? tags.join(' ').toLowerCase() : '';
      return title.includes(s) || short.includes(s) || tagsStr.includes(s);
    });
  }

  // Sort
  if (sort === 'newest') {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'popular') {
    filtered.sort((a, b) => b.students - a.students);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'cheapest') {
    filtered.sort((a, b) => a.discountPrice - b.discountPrice);
  }

  // Pagination
  const total = filtered.length;
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + Number(limit));

  // Localize output
  const localized = paged.map(c => localizeCourse(c, lang));

  res.json({
    success: true,
    data: {
      courses: localized,
      pagination: {
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
        limit: Number(limit),
      },
    },
  });
});

// Get featured courses
app.get('/api/courses/featured', (req, res) => {
  const lang = req.query.lang || 'fa';
  const featured = courses.filter(c => c.isFeatured).map(c => localizeCourse(c, lang));
  res.json({ success: true, data: featured });
});

// Get newest courses
app.get('/api/courses/newest', (req, res) => {
  const lang = req.query.lang || 'fa';
  const newest = [...courses]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)
    .map(c => localizeCourse(c, lang));
  res.json({ success: true, data: newest });
});

// Get popular courses
app.get('/api/courses/popular', (req, res) => {
  const lang = req.query.lang || 'fa';
  const popular = [...courses]
    .sort((a, b) => b.students - a.students)
    .slice(0, 6)
    .map(c => localizeCourse(c, lang));
  res.json({ success: true, data: popular });
});

// Get single course by slug
app.get('/api/courses/:slug', (req, res) => {
  const lang = req.query.lang || 'fa';
  const course = courses.find(c => c.slug === req.params.slug);
  if (!course) {
    return res.status(404).json({ success: false, message: lang === 'fa' ? 'دوره یافت نشد' : 'Course not found' });
  }
  res.json({ success: true, data: localizeCourse(course, lang) });
});

// Get related courses
app.get('/api/courses/:slug/related', (req, res) => {
  const lang = req.query.lang || 'fa';
  const course = courses.find(c => c.slug === req.params.slug);
  if (!course) {
    return res.status(404).json({ success: false, message: lang === 'fa' ? 'دوره یافت نشد' : 'Course not found' });
  }
  const related = courses
    .filter(c => c.category === course.category && c.id !== course.id)
    .slice(0, 3)
    .map(c => localizeCourse(c, lang));
  res.json({ success: true, data: related });
});

// Get all categories
app.get('/api/categories', (req, res) => {
  const lang = req.query.lang || 'fa';
  const localized = categories.map(c => ({
    ...c,
    name: localize(c.name, lang),
    description: localize(c.description, lang),
  }));
  res.json({ success: true, data: localized });
});

// Stats endpoint
app.get('/api/stats', (req, res) => {
  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);
  const totalCourses = courses.length;
  const totalInstructors = new Set(courses.map(c => {
    const inst = c.instructor;
    return typeof inst === 'object' ? inst.fa : inst;
  })).size;
  const totalHours = courses.reduce((sum, c) => {
    const d = typeof c.duration === 'object' ? c.duration.fa : c.duration;
    const m = d ? d.match(/[\d]+/) : null;
    return sum + (m ? parseInt(m[0]) : 0);
  }, 0);
  res.json({
    success: true,
    data: { totalStudents, totalCourses, totalInstructors, totalHours },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
