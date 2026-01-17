
import { Section } from '../types';

export const quizData: Section[] = [
  {
    id: 'A',
    title: 'A. Prepositions (Multiple Choice)',
    description: 'in / on / at / from...to...',
    questions: Array.from({ length: 15 }).map((_, i) => ({
      id: `a${i}`,
      type: 'MULTIPLE_CHOICE',
      text: [
        `The astronaut's mission starts ______ July.`,
        `The school sports meet is ______ 15th October ______ 20th October.`,
        `My robot goes to sleep ______ 11:45 p.m.`,
        `We play table tennis ______ Sunday mornings.`,
        `The magic show begins ______ the afternoon.`,
        `Grandpa exercises ______ dawn every day.`,
        `Our winter camp is ______ December ______ January.`,
        `The concert starts ______ 7:30 p.m. ______ night.`,
        `My baby brother was born ______ 2021.`,
        `We usually visit the library ______ Saturdays.`,
        `The rocket launches ______ 5th September.`,
        `The shop is open ______ 9:00 a.m. ______ 9:00 p.m.`,
        `It is very cold ______ winter.`,
        `The train arrives ______ noon.`,
        `My birthday party is ______ Saturday.`
      ][i % 15],
      options: i % 2 === 0 ? ['in', 'on', 'at'] : ['from...to...', 'at...in...', 'on...at...'],
      answer: [
        'in', 'from...to...', 'at', 'on', 'in', 'at', 'from...to...', 'at', 'in', 'on', 'on', 'from...to...', 'in', 'at', 'on'
      ][i % 15]
    }))
  },
  {
    id: 'B',
    title: 'B. Conjunctions (Multiple Choice)',
    description: 'and / but / or',
    questions: Array.from({ length: 12 }).map((_, i) => ({
      id: `b${i}`,
      type: 'MULTIPLE_CHOICE',
      text: [
        `I can play basketball ______ the guitar.`,
        `The alien does not like burgers ______ pizza.`,
        `The robot can speak English ______ it cannot write.`,
        `Would you like some apple juice ______ milk?`,
        `The tiger is big ______ very scary.`,
        `I am hungry ______ there is no food in the fridge.`,
        `Do you prefer swimming ______ running?`,
        `She likes reading comics ______ watching TV.`,
        `The monster is strong ______ he is very kind.`,
        `He does not want to wear the red shirt ______ the blue one.`,
        `It is raining outside ______ it is warm.`,
        `We have a dog ______ a cat at home.`
      ][i % 12],
      options: ['and', 'but', 'or'],
      answer: ['and', 'or', 'but', 'or', 'and', 'but', 'or', 'and', 'but', 'or', 'but', 'and'][i % 12]
    }))
  },
  {
    id: 'C',
    title: 'C. Containers (Multiple Choice)',
    description: 'cup / bottle / slice / can / packet',
    questions: Array.from({ length: 12 }).map((_, i) => ({
      id: `c${i}`,
      type: 'MULTIPLE_CHOICE',
      text: [
        `a ______ of cold lemon tea`,
        `a ______ of spicy pizza`,
        `a ______ of apple juice`,
        `a ______ of French fries`,
        `a ______ of grape soda`,
        `a ______ of hot soup`,
        `a ______ of chocolate cookies`,
        `a ______ of milk`,
        `a ______ of cheese`,
        `a ______ of water`,
        `a ______ of coffee`,
        `a ______ of potato chips`
      ][i % 12],
      options: ['cup', 'bottle', 'slice', 'can', 'packet', 'bowl'],
      answer: ['cup', 'slice', 'bottle', 'packet', 'can', 'bowl', 'packet', 'bottle', 'slice', 'bottle', 'cup', 'packet'][i % 12]
    }))
  },
  {
    id: 'D',
    title: 'D. Vocabulary (Multiple Choice)',
    description: 'worry / hotel / book shop / restaurant / sweet shop / cinema',
    questions: Array.from({ length: 12 }).map((_, i) => ({
      id: `d${i}`,
      type: 'MULTIPLE_CHOICE',
      text: [
        `My cousin wants to buy some stickers in the ______.`,
        `Does the robot want to buy a dictionary in the ______?`,
        `We will stay in a ______ when we visit London.`,
        `We eat delicious noodles in the ______.`,
        `The teacher said: "Don't ______! You can do it."`,
        `I want to watch the new superhero movie in the ______.`,
        `She wants to buy some gummy bears in the ______.`,
        `Let's find some storybooks in the ______.`,
        `The tourists are sleeping in the ______.`,
        `We had a big birthday dinner in the ______.`,
        `The ______ is playing an exciting film.`,
        `My parents are buying cakes in the ______.`
      ][i % 12],
      options: ['book shop', 'hotel', 'restaurant', 'sweet shop', 'cinema', 'worry', 'bakery'],
      answer: ['sweet shop', 'book shop', 'hotel', 'restaurant', 'worry', 'cinema', 'sweet shop', 'book shop', 'hotel', 'restaurant', 'cinema', 'bakery'][i % 12]
    }))
  },
  {
    id: 'E',
    title: 'E. Word Order',
    description: 'Rearrange words correctly.',
    questions: [
      // Fix: Added mandatory 'text' property for REARRANGE questions to resolve TypeScript errors
      { id: 'e1', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['Where', 'do', 'you', 'want', 'to', 'go', '?'], answer: 'Where do you want to go?' },
      { id: 'e2', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['What', 'do', 'they', 'want', 'to', 'eat', '?'], answer: 'What do they want to eat?' },
      { id: 'e3', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['I', 'want', 'to', 'go', 'to', 'the', 'sweet', 'shop', '.'], answer: 'I want to go to the sweet shop.' },
      { id: 'e4', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['She', 'wants', 'to', 'buy', 'a', 'packet', 'of', 'chips', '.'], answer: 'She wants to buy a packet of chips.' },
      { id: 'e5', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['Do', 'you', 'want', 'to', 'play', 'football', '?'], answer: 'Do you want to play football?' },
      { id: 'e6', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['The', 'cinema', 'is', 'next', 'to', 'the', 'bank', '.'], answer: 'The cinema is next to the bank.' },
      { id: 'e7', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['There', 'is', 'a', 'lot', 'of', 'milk', '.'], answer: 'There is a lot of milk.' },
      { id: 'e8', type: 'REARRANGE', text: 'Rearrange the words to make a correct sentence.', words: ['He', 'does', 'not', 'like', 'pizza', 'or', 'soup', '.'], answer: 'He does not like pizza or soup.' }
    ]
  },
  {
    id: 'F',
    title: 'F. Translation',
    description: 'English to Chinese / Chinese to English.',
    questions: [
      { id: 'f1', type: 'TRANSLATE', text: 'We want to go to the book shop.', answer: '我們想去書店。' },
      { id: 'f2', type: 'TRANSLATE', text: 'Which toy do you like?', answer: '你喜歡哪一個玩具？' },
      { id: 'f3', type: 'TRANSLATE', text: '你想去哪裡？', answer: 'Where do you want to go?' },
      { id: 'f4', type: 'TRANSLATE', text: '我想看電影。', answer: 'I want to watch a film.' },
      { id: 'f5', type: 'TRANSLATE', text: 'I want to eat dim sum.', answer: '我想吃點心。' },
      { id: 'f6', type: 'TRANSLATE', text: 'There are a lot of noodles.', answer: '這裡有很多麵條。' }
    ]
  },
  {
    id: 'G',
    title: 'G. Quantifiers',
    description: 'a lot of / any / some',
    questions: [
      { id: 'g1', type: 'MULTIPLE_CHOICE', text: 'There are ( a lot of / any ) noodles.', options: ['a lot of', 'any'], answer: 'a lot of' },
      { id: 'g2', type: 'MULTIPLE_CHOICE', text: 'There is not ( some / any ) rice.', options: ['some', 'any'], answer: 'any' },
      { id: 'g3', type: 'FILL_BLANK', text: 'There are ______ sandwiches.', answer: 'some' },
      { id: 'g4', type: 'FILL_BLANK', text: 'There is ______ juice.', answer: 'a lot of' },
      { id: 'g5', type: 'FILL_BLANK', text: 'There are not ______ vegetables.', answer: 'any' }
    ]
  },
  {
    id: 'H',
    title: 'H. Grammar Choice',
    description: 'Check Subject-Verb agreement.',
    questions: [
      { id: 'h1', type: 'MULTIPLE_CHOICE', text: 'I ( want / wants ) to plant vegetables.', options: ['want', 'wants'], answer: 'want' },
      { id: 'h2', type: 'MULTIPLE_CHOICE', text: 'Jenny ( don\'t / doesn\'t ) want to go swimming.', options: ["don't", "doesn't"], answer: "doesn't" },
      { id: 'h3', type: 'MULTIPLE_CHOICE', text: 'I ( don\'t / doesn\'t ) want to ride a horse.', options: ["don't", "doesn't"], answer: "don't" },
      { id: 'h4', type: 'FILL_BLANK', text: '( Do / Does ) ______ he ( want / wants ) ______ to feed animals?', answer: ['Does', 'want'] },
      { id: 'h5', type: 'MULTIPLE_CHOICE', text: '( How much / How ) ______ water do you have?', options: ['How much', 'How'], answer: 'How much' },
      { id: 'h6', type: 'MULTIPLE_CHOICE', text: '( How / How many ) ______ are you?', options: ['How', 'How many'], answer: 'How' },
      { id: 'h7', type: 'MULTIPLE_CHOICE', text: '( Which / What ) ______ one is your pencil?', options: ['Which', 'What'], answer: 'Which' },
      { id: 'h8', type: 'MULTIPLE_CHOICE', text: '( How / What time ) ______ is it?', options: ['How', 'What time'], answer: 'What time' }
    ]
  },
  {
    id: 'I',
    title: 'I. Correction',
    description: 'Fix the underlined word.',
    questions: [
      { id: 'i1', type: 'FILL_BLANK', text: 'Is there any vegetables? ______', answer: 'Are' },
      { id: 'i2', type: 'FILL_BLANK', text: 'What do you want to go this Sunday? (Answer: The farm) ______', answer: 'Where' },
      { id: 'i3', type: 'FILL_BLANK', text: 'I can dance well but sing well. ______', answer: 'and' },
      { id: 'i4', type: 'FILL_BLANK', text: 'I want to go to the cinema because I want to plant flowers. ______', answer: 'farm' }
    ]
  },
  {
    id: 'J',
    title: 'J. Sequences',
    description: 'First, Next, Then, Finally',
    questions: [
      { id: 'j1', type: 'FILL_BLANK', text: '______, I want to go swimming.', answer: 'First' },
      { id: 'j2', type: 'FILL_BLANK', text: '______, I want to look at shells.', answer: 'Next' },
      { id: 'j3', type: 'FILL_BLANK', text: '______, I want to ride a horse.', answer: 'Then' },
      { id: 'j4', type: 'FILL_BLANK', text: '______, I want to pick fruit.', answer: 'Finally' }
    ]
  },
  {
    id: 'K',
    title: 'K. Scene Completion',
    description: 'Where and What do you want to do?',
    questions: [
      { id: 'k1', type: 'FILL_BLANK', text: 'Where do you ______ to go? (want)', answer: 'want' },
      { id: 'k2', type: 'FILL_BLANK', text: 'I want to go ______ the book shop.', answer: 'to' },
      { id: 'k3', type: 'FILL_BLANK', text: '______ do you want to do? (What)', answer: 'What' },
      { id: 'k4', type: 'FILL_BLANK', text: 'I want to ______ comics.', answer: 'read' }
    ]
  },
  {
    id: 'L',
    title: 'L. Matching',
    description: 'Match Q&A.',
    questions: [
      { id: 'l1', type: 'MULTIPLE_CHOICE', text: 'Which dress do you like? The pink or red one?', options: ['The pink one.', 'Yes, there are.', 'It is $30.'], answer: 'The pink one.' },
      { id: 'l2', type: 'MULTIPLE_CHOICE', text: 'Where do you want to go?', options: ['Sweet shop.', 'At 1 p.m.', 'The pink dress.'], answer: 'Sweet shop.' },
      { id: 'l3', type: 'MULTIPLE_CHOICE', text: 'When is Open Day?', options: ['1st June.', 'The red one.', 'No, there isn\'t.'], answer: '1st June.' },
      { id: 'l4', type: 'MULTIPLE_CHOICE', text: 'Are there any vegetables?', options: ['Yes, there are.', 'It is $50.', 'I want to go.'], answer: 'Yes, there are.' },
      { id: 'l5', type: 'MULTIPLE_CHOICE', text: 'How much is an apple pie?', options: ['Thirty dollars.', 'The red one.', 'Next week.'], answer: 'Thirty dollars.' }
    ]
  }
];
