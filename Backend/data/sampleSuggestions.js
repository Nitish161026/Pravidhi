import Suggestion from '../models/suggestionModel.js';

const sampleSuggestions = [
  {
    title: 'Add Dark Mode Feature',
    message: 'It would be great to have a dark mode option for better user experience during night time usage. This feature is highly requested by many users and would improve accessibility.',
    category: 'feature-request',
    priority: 'medium',
    status: 'pending',
    userName: 'John Doe',
    userEmail: 'john@example.com',
    isAnonymous: false,
    votes: { up: 15, down: 2 },
    tags: ['ui', 'accessibility', 'user-experience'],
    adminNotes: '',
  },
  {
    title: 'Recipe Search is Slow',
    message: 'The recipe search functionality takes too long to return results, especially when filtering by multiple criteria. Sometimes it takes more than 10 seconds to load results.',
    category: 'bug-report',
    priority: 'high',
    status: 'under-review',
    userName: 'Jane Smith',
    userEmail: 'jane@example.com',
    isAnonymous: false,
    votes: { up: 8, down: 0 },
    tags: ['performance', 'search', 'optimization'],
    adminNotes: 'Investigating database query optimization. Found potential issues with indexing.',
  },
  {
    title: 'Add Vegetarian Filter',
    message: 'Please add a dedicated filter for vegetarian recipes to make it easier for vegetarian users to find suitable recipes without having to check each recipe individually.',
    category: 'improvement',
    priority: 'low',
    status: 'in-progress',
    userName: 'Anonymous',
    userEmail: '',
    isAnonymous: true,
    votes: { up: 12, down: 1 },
    tags: ['filter', 'dietary', 'vegetarian'],
    adminNotes: 'Feature development in progress. Expected completion in next sprint.',
  },
  {
    title: 'Mobile App Crashes on iOS',
    message: 'The mobile app crashes when trying to save recipes to favorites on iOS devices. This happens consistently on iPhone 12 and newer models running iOS 15+.',
    category: 'bug-report',
    priority: 'urgent',
    status: 'resolved',
    userName: 'Mike Johnson',
    userEmail: 'mike@example.com',
    isAnonymous: false,
    votes: { up: 5, down: 0 },
    tags: ['mobile', 'ios', 'favorites', 'crash'],
    adminNotes: 'Fixed in version 2.1.3. Issue was related to memory management in the favorites module.',
    resolvedAt: new Date('2024-01-15T12:00:00Z'),
  },
  {
    title: 'Add Nutrition Facts',
    message: 'It would be helpful to have nutrition facts displayed for each recipe, including calories, protein, carbs, and fat content per serving.',
    category: 'feature-request',
    priority: 'medium',
    status: 'pending',
    userName: 'Sarah Wilson',
    userEmail: 'sarah@example.com',
    isAnonymous: false,
    votes: { up: 18, down: 3 },
    tags: ['nutrition', 'health', 'information'],
    adminNotes: '',
  },
  {
    title: 'Export Recipe to PDF',
    message: 'Allow users to export recipes to PDF format for printing or offline viewing. This would be very useful for cooking without having to keep the phone/tablet screen on.',
    category: 'feature-request',
    priority: 'low',
    status: 'pending',
    userName: 'David Brown',
    userEmail: 'david@example.com',
    isAnonymous: false,
    votes: { up: 9, down: 1 },
    tags: ['export', 'pdf', 'printing', 'offline'],
    adminNotes: '',
  },
  {
    title: 'Recipe Rating System',
    message: 'Implement a 5-star rating system for recipes so users can rate and review recipes they have tried. This would help other users find the best recipes.',
    category: 'improvement',
    priority: 'medium',
    status: 'under-review',
    userName: 'Lisa Garcia',
    userEmail: 'lisa@example.com',
    isAnonymous: false,
    votes: { up: 22, down: 2 },
    tags: ['rating', 'review', 'community', 'feedback'],
    adminNotes: 'Evaluating implementation options and database schema changes required.',
  },
  {
    title: 'Ingredient Substitution Suggestions',
    message: 'Add a feature that suggests ingredient substitutions when users don\'t have certain ingredients available. This would make recipes more accessible.',
    category: 'feature-request',
    priority: 'high',
    status: 'in-progress',
    userName: 'Alex Thompson',
    userEmail: 'alex@example.com',
    isAnonymous: false,
    votes: { up: 16, down: 0 },
    tags: ['ingredients', 'substitution', 'accessibility', 'cooking-tips'],
    adminNotes: 'Working on ingredient database and substitution algorithms. 70% complete.',
  },
];

export const seedSuggestions = async () => {
  try {
    // Clear existing suggestions (optional)
    await Suggestion.deleteMany({});
    
    // Insert sample suggestions
    await Suggestion.insertMany(sampleSuggestions);
    
    console.log('✅ Sample suggestions seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding suggestions:', error);
  }
};

export default sampleSuggestions;