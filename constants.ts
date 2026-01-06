
import { Subject, ClassLevel } from './types';

export const CLASSES: ClassLevel[] = ['6', '7', '8', '9', '10'];

const MATH_6 = ['Knowing Our Numbers', 'Whole Numbers', 'Playing with Numbers', 'Basic Geometrical Ideas', 'Elementary Shapes', 'Integers', 'Fractions', 'Decimals', 'Data Handling', 'Mensuration', 'Algebra', 'Ratio and Proportion'];
const SCI_6 = ['Components of Food', 'Sorting Materials', 'Separation of Substances', 'Getting to Know Plants', 'Body Movements', 'Living Organisms', 'Motion and Measurement', 'Light, Shadows and Reflections', 'Electricity and Circuits', 'Fun with Magnets', 'Air Around Us'];
const SST_6 = ['What, Where, How and When?', 'From Hunting-Gathering to Growing Food', 'In the Earliest Cities', 'What Books and Burials Tell Us', 'Kingdoms and Republics', 'New Questions and Ideas', 'Ashoka, The Emperor', 'The Earth in the Solar System', 'Globe: Latitudes and Longitudes', 'Motions of the Earth', 'Maps', 'Major Domains of the Earth', 'Understanding Diversity', 'What is Government?', 'Panchayati Raj'];
const ENG_6 = ['Who Did Patrick’s Homework?', 'How the Dog Found Himself a New Master!', 'Taro’s Reward', 'An Indian-American Woman in Space', 'A Different Kind of School', 'Who I Am', 'Fair Play', 'A Game of Chance', 'Desert Animals', 'The Banyan Tree'];

const MATH_7 = ['Integers', 'Fractions and Decimals', 'Data Handling', 'Simple Equations', 'Lines and Angles', 'The Triangle and its Properties', 'Comparing Quantities', 'Rational Numbers', 'Perimeter and Area', 'Algebraic Expressions', 'Exponents and Powers', 'Symmetry', 'Visualising Solid Shapes'];
const SCI_7 = ['Nutrition in Plants', 'Nutrition in Animals', 'Heat', 'Acids, Bases and Salts', 'Physical and Chemical Changes', 'Respiration in Organisms', 'Transportation in Animals and Plants', 'Reproduction in Plants', 'Motion and Time', 'Electric Current', 'Light', 'Forests: Our Lifeline', 'Wastewater Story'];
const SST_7 = ['Tracing Changes Through a Thousand Years', 'New Kings and Kingdoms', 'The Delhi Sultans', 'The Mughal Empire', 'Rulers and Buildings', 'Environment', 'Inside Our Earth', 'Our Changing Earth', 'Air', 'Water', 'On Equality', 'Role of the Government in Health', 'How the State Government Works'];
const ENG_7 = ['Three Questions', 'A Gift of Chappals', 'Gopal and the Hilsa Fish', 'The Ashes That Made Trees Bloom', 'Quality', 'Expert Detectives', 'The Invention of Vita-Wonk', 'Fire: Friend and Foe', 'A Bicycle in Good Repair', 'The Story of Cricket'];

const MATH_8 = ['Rational Numbers', 'Linear Equations in One Variable', 'Understanding Quadrilaterals', 'Data Handling', 'Squares and Square Roots', 'Cubes and Cube Roots', 'Comparing Quantities', 'Algebraic Expressions', 'Mensuration', 'Exponents and Powers', 'Direct and Inverse Proportions', 'Factorisation', 'Introduction to Graphs'];
const SCI_8 = ['Crop Production and Management', 'Microorganisms', 'Coal and Petroleum', 'Combustion and Flame', 'Conservation of Plants and Animals', 'Reproduction in Animals', 'Adolescence', 'Force and Pressure', 'Friction', 'Sound', 'Chemical Effects of Electric Current', 'Natural Phenomena', 'Light'];
const SST_8 = ['How, When and Where', 'From Trade to Territory', 'Ruling the Countryside', 'Tribals, Dikus and the Golden Age', 'When People Rebel', 'Resources', 'Land, Soil, Water, Natural Vegetation', 'Agriculture', 'Industries', 'Human Resources', 'The Indian Constitution', 'Understanding Secularism', 'Why do we need a Parliament?', 'Judiciary'];
const ENG_8 = ['The Best Christmas Present in the World', 'The Tsunami', 'Glimpses of the Past', 'Bepin Choudhury’s Lapse of Memory', 'The Summit Within', 'This is Jody’s Fawn', 'A Visit to Cambridge', 'A Short Monsoon Diary', 'The Great Stone Face'];

const MATH_9 = ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations in Two Variables', 'Euclid Geometry', 'Lines and Angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Herons Formula', 'Surface Areas and Volumes', 'Statistics'];
const SCI_9 = ['Matter in Our Surroundings', 'Is Matter Around Us Pure', 'Atoms and Molecules', 'Structure of the Atom', 'The Fundamental Unit of Life', 'Tissues', 'Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound', 'Food Resources'];
const SST_9 = ['The French Revolution', 'Socialism in Europe', 'Nazism and the Rise of Hitler', 'India - Size and Location', 'Physical Features of India', 'Drainage', 'Climate', 'Natural Vegetation', 'Population', 'What is Democracy? Why Democracy?', 'Constitutional Design', 'Electoral Politics', 'Working of Institutions', 'The Story of Village Palampur', 'People as Resource'];
const ENG_9 = ['The Fun They Had', 'The Sound of Music', 'The Little Girl', 'A Truly Beautiful Mind', 'The Snake and the Mirror', 'My Childhood', 'Reach for the Top', 'Kathmandu', 'If I Were You', 'The Road Not Taken', 'Wind', 'Rain on the Roof', 'The Lake Isle of Innisfree'];
const IT_9 = ['Communication Skills', 'Self-Management Skills', 'ICT Skills', 'Entrepreneurial Skills', 'Green Skills', 'Introduction to IT-ITES Industry', 'Data Entry & Keyboarding Skills', 'Digital Documentation', 'Electronic Spreadsheet', 'Digital Presentation'];

const MATH_10 = ['Real Numbers', 'Polynomials', 'Linear Equations', 'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry', 'Trigonometry', 'Applications of Trigonometry', 'Circles', 'Areas Related to Circles', 'Surface Areas and Volumes', 'Statistics', 'Probability'];
const SCI_10 = ['Chemical Reactions', 'Acids, Bases and Salts', 'Metals and Non-metals', 'Carbon Compounds', 'Life Processes', 'Control and Coordination', 'Reproduction', 'Heredity', 'Light Reflection & Refraction', 'Human Eye', 'Electricity', 'Magnetic Effects', 'Our Environment'];
const SST_10 = ['Rise of Nationalism in Europe', 'Nationalism in India', 'Making of a Global World', 'Age of Industrialization', 'Print Culture', 'Resources and Development', 'Forest and Wildlife', 'Water Resources', 'Agriculture', 'Minerals and Energy', 'Manufacturing Industries', 'Power Sharing', 'Federalism', 'Gender, Religion and Caste', 'Development', 'Sectors of Economy', 'Money and Credit'];
const ENG_10 = ['A Letter to God', 'Nelson Mandela', 'Two Stories about Flying', 'Anne Frank', 'Glimpses of India', 'Madam Rides the Bus', 'The Sermon at Benares', 'The Proposal', 'Dust of Snow', 'Fire and Ice', 'Tiger in the Zoo', 'Amanda', 'The Trees', 'Fog'];
const IT_10 = ['Communication Skills-II', 'Self-Management Skills-II', 'ICT Skills-II', 'Entrepreneurial Skills-II', 'Green Skills-II', 'Digital Documentation (Advanced)', 'Electronic Spreadsheet (Advanced)', 'Database Management System', 'Web Applications and Security'];

export const SUBJECTS_BY_CLASS: Record<ClassLevel, Subject[]> = {
  '6': [
    { id: 'mathematics', name: 'Mathematics', icon: '📐', color: 'blue', chapters: MATH_6 },
    { id: 'science', name: 'Science', icon: '🧪', color: 'green', chapters: SCI_6 },
    { id: 'social_science', name: 'Social Science', icon: '🌍', color: 'orange', chapters: SST_6 },
    { id: 'english', name: 'English', icon: '📚', color: 'purple', chapters: ENG_6 },
    { id: 'hindi', name: 'Hindi', icon: '✍️', color: 'red', chapters: ['Basant', 'Bal Ram Katha'] }
  ],
  '7': [
    { id: 'mathematics', name: 'Mathematics', icon: '📐', color: 'blue', chapters: MATH_7 },
    { id: 'science', name: 'Science', icon: '🧪', color: 'green', chapters: SCI_7 },
    { id: 'social_science', name: 'Social Science', icon: '🌍', color: 'orange', chapters: SST_7 },
    { id: 'english', name: 'English', icon: '📚', color: 'purple', chapters: ENG_7 },
    { id: 'hindi', name: 'Hindi', icon: '✍️', color: 'red', chapters: ['Basant', 'Mahabharat'] }
  ],
  '8': [
    { id: 'mathematics', name: 'Mathematics', icon: '📐', color: 'blue', chapters: MATH_8 },
    { id: 'science', name: 'Science', icon: '🧪', color: 'green', chapters: SCI_8 },
    { id: 'social_science', name: 'Social Science', icon: '🌍', color: 'orange', chapters: SST_8 },
    { id: 'english', name: 'English', icon: '📚', color: 'purple', chapters: ENG_8 },
    { id: 'hindi', name: 'Hindi', icon: '✍️', color: 'red', chapters: ['Basant', 'Bharat Ki Khoj'] }
  ],
  '9': [
    { id: 'mathematics', name: 'Mathematics', icon: '📐', color: 'blue', chapters: MATH_9 },
    { id: 'science', name: 'Science', icon: '🧪', color: 'green', chapters: SCI_9 },
    { id: 'social_science', name: 'Social Science', icon: '🌍', color: 'orange', chapters: SST_9 },
    { id: 'english', name: 'English', icon: '📚', color: 'purple', chapters: ENG_9 },
    { id: 'hindi', name: 'Hindi', icon: '✍️', color: 'red', chapters: ['Kshitij', 'Kritika', 'Sparsh', 'Sanchayan'] },
    { id: 'computer_science', name: 'Information Tech', icon: '💻', color: 'cyan', chapters: IT_9 }
  ],
  '10': [
    { id: 'mathematics', name: 'Mathematics', icon: '📐', color: 'blue', chapters: MATH_10 },
    { id: 'science', name: 'Science', icon: '🧪', color: 'green', chapters: SCI_10 },
    { id: 'social_science', name: 'Social Science', icon: '🌍', color: 'orange', chapters: SST_10 },
    { id: 'english', name: 'English', icon: '📚', color: 'purple', chapters: ENG_10 },
    { id: 'hindi', name: 'Hindi', icon: '✍️', color: 'red', chapters: ['Kshitij', 'Kritika', 'Sparsh', 'Sanchayan'] },
    { id: 'computer_science', name: 'Information Tech', icon: '💻', color: 'cyan', chapters: IT_10 }
  ]
};

export const DEFAULT_BLUEPRINT = [
  { id: 'A', name: 'Section A', marksPerQuestion: 1, questionType: 'Objective/MCQ', count: 20 },
  { id: 'B', name: 'Section B', marksPerQuestion: 2, questionType: 'Very Short Answer', count: 5 },
  { id: 'C', name: 'Section C', marksPerQuestion: 3, questionType: 'Short Answer', count: 6 },
  { id: 'D', name: 'Section D', marksPerQuestion: 5, questionType: 'Long Answer', count: 4 },
  { id: 'E', name: 'Section E', marksPerQuestion: 4, questionType: 'Case Based', count: 3 },
];
