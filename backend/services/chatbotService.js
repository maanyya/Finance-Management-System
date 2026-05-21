// This file handles all chatbot logic
// Simple rule-based chatbot for financial help
// No AI needed - just predefined Q&A

// Chatbot knowledge base - predefined questions and answers
const chatbotKnowledge = {
  // Greeting
  "hello": "👋 Hello! I'm your Finance Assistant. I can help you with questions about budgeting, saving, spending, and financial management. What would you like to know?",
  "hi": "👋 Hi there! I'm your Finance Assistant. Ask me anything about money management!",
  "hey": "👋 Hey! How can I help you with your finances today?",

  // How to save money
  "how to save money": "💰 Here are some ways to save money:\n1. Set a monthly budget and stick to it\n2. Track all your expenses\n3. Cut unnecessary spending\n4. Use the 50/30/20 rule (50% needs, 30% wants, 20% savings)\n5. Automate your savings\n6. Find ways to increase your income\n7. Avoid impulse purchases",

  "save money": "💰 Here are some ways to save money:\n1. Set a monthly budget and stick to it\n2. Track all your expenses\n3. Cut unnecessary spending\n4. Use the 50/30/20 rule (50% needs, 30% wants, 20% savings)\n5. Automate your savings\n6. Find ways to increase your income\n7. Avoid impulse purchases",

  "saving tips": "💰 Here are some ways to save money:\n1. Set a monthly budget and stick to it\n2. Track all your expenses\n3. Cut unnecessary spending\n4. Use the 50/30/20 rule (50% needs, 30% wants, 20% savings)\n5. Automate your savings\n6. Find ways to increase your income\n7. Avoid impulse purchases",

  // How to reduce expenses
  "how to reduce expenses": "📉 Here are ways to reduce your expenses:\n1. Review your subscriptions and cancel unused ones\n2. Cook meals at home instead of eating out\n3. Use public transport instead of driving\n4. Shop with a list to avoid impulse buying\n5. Look for discounts and use coupons\n6. Reduce energy consumption\n7. Buy generic brands instead of premium ones",

  "reduce expenses": "📉 Here are ways to reduce your expenses:\n1. Review your subscriptions and cancel unused ones\n2. Cook meals at home instead of eating out\n3. Use public transport instead of driving\n4. Shop with a list to avoid impulse buying\n5. Look for discounts and use coupons\n6. Reduce energy consumption\n7. Buy generic brands instead of premium ones",

  "cut spending": "📉 Here are ways to reduce your expenses:\n1. Review your subscriptions and cancel unused ones\n2. Cook meals at home instead of eating out\n3. Use public transport instead of driving\n4. Shop with a list to avoid impulse buying\n5. Look for discounts and use coupons\n6. Reduce energy consumption\n7. Buy generic brands instead of premium ones",

  // What is a budget
  "what is a budget": "📊 A budget is a plan for your money. It shows:\n1. How much money you earn (income)\n2. How much money you spend (expenses)\n3. How much money you save (balance)\n\nBudgeting helps you:\n- Control your spending\n- Save for goals\n- Avoid debt\n- Make better financial decisions",

  "budget": "📊 A budget is a plan for your money. It shows:\n1. How much money you earn (income)\n2. How much money you spend (expenses)\n3. How much money you save (balance)\n\nBudgeting helps you:\n- Control your spending\n- Save for goals\n- Avoid debt\n- Make better financial decisions",

  "budgeting": "📊 A budget is a plan for your money. It shows:\n1. How much money you earn (income)\n2. How much money you spend (expenses)\n3. How much money you save (balance)\n\nBudgeting helps you:\n- Control your spending\n- Save for goals\n- Avoid debt\n- Make better financial decisions",

  // How to track spending
  "how to track spending": "📝 Here's how to track your spending:\n1. Write down every expense\n2. Categorize expenses (food, transport, entertainment, etc.)\n3. Use our app to log transactions\n4. Review your spending weekly\n5. Compare actual vs budgeted spending\n6. Identify areas where you overspend\n7. Adjust your budget accordingly",

  "track spending": "📝 Here's how to track your spending:\n1. Write down every expense\n2. Categorize expenses (food, transport, entertainment, etc.)\n3. Use our app to log transactions\n4. Review your spending weekly\n5. Compare actual vs budgeted spending\n6. Identify areas where you overspend\n7. Adjust your budget accordingly",

  "tracking expenses": "📝 Here's how to track your spending:\n1. Write down every expense\n2. Categorize expenses (food, transport, entertainment, etc.)\n3. Use our app to log transactions\n4. Review your spending weekly\n5. Compare actual vs budgeted spending\n6. Identify areas where you overspend\n7. Adjust your budget accordingly",

  // What is overspending
  "what is overspending": "⚠️ Overspending means spending more money than you planned or budgeted.\n\nSigns of overspending:\n- Your expenses exceed your income\n- You're spending more than your budget\n- You're using credit cards to cover expenses\n- You have no money left at the end of the month\n\nHow to avoid overspending:\n1. Set a realistic budget\n2. Track your spending\n3. Use our budget alerts\n4. Avoid impulse purchases\n5. Plan your expenses",

  "overspending": "⚠️ Overspending means spending more money than you planned or budgeted.\n\nSigns of overspending:\n- Your expenses exceed your income\n- You're spending more than your budget\n- You're using credit cards to cover expenses\n- You have no money left at the end of the month\n\nHow to avoid overspending:\n1. Set a realistic budget\n2. Track your spending\n3. Use our budget alerts\n4. Avoid impulse purchases\n5. Plan your expenses",

  // Emergency fund
  "emergency fund": "🆘 An emergency fund is money saved for unexpected expenses.\n\nWhy you need it:\n- Car repairs\n- Medical bills\n- Job loss\n- Home repairs\n\nHow to build it:\n1. Start small (₹1000-5000)\n2. Save regularly\n3. Keep it separate from regular savings\n4. Aim for 3-6 months of expenses\n5. Don't use it for non-emergencies",

  "emergency": "🆘 An emergency fund is money saved for unexpected expenses.\n\nWhy you need it:\n- Car repairs\n- Medical bills\n- Job loss\n- Home repairs\n\nHow to build it:\n1. Start small (₹1000-5000)\n2. Save regularly\n3. Keep it separate from regular savings\n4. Aim for 3-6 months of expenses\n5. Don't use it for non-emergencies",

  // Financial goals
  "financial goals": "🎯 Financial goals are targets for your money.\n\nTypes of goals:\n1. Short-term (1 year): Emergency fund, vacation\n2. Medium-term (1-5 years): Car, education\n3. Long-term (5+ years): House, retirement\n\nHow to set goals:\n1. Be specific (amount and date)\n2. Make them realistic\n3. Write them down\n4. Create a plan\n5. Track progress\n6. Celebrate milestones",

  "goals": "🎯 Financial goals are targets for your money.\n\nTypes of goals:\n1. Short-term (1 year): Emergency fund, vacation\n2. Medium-term (1-5 years): Car, education\n3. Long-term (5+ years): House, retirement\n\nHow to set goals:\n1. Be specific (amount and date)\n2. Make them realistic\n3. Write them down\n4. Create a plan\n5. Track progress\n6. Celebrate milestones",

  // Debt management
  "debt": "💳 Debt is money you owe to someone.\n\nTypes of debt:\n1. Credit card debt\n2. Personal loans\n3. Student loans\n4. Mortgage\n\nHow to manage debt:\n1. List all debts\n2. Pay more than minimum\n3. Pay high-interest debt first\n4. Avoid new debt\n5. Create a repayment plan\n6. Consider consolidation",

  "debt management": "💳 Debt is money you owe to someone.\n\nTypes of debt:\n1. Credit card debt\n2. Personal loans\n3. Student loans\n4. Mortgage\n\nHow to manage debt:\n1. List all debts\n2. Pay more than minimum\n3. Pay high-interest debt first\n4. Avoid new debt\n5. Create a repayment plan\n6. Consider consolidation",

  // Help/Features
  "help": "📚 I can help you with:\n1. How to save money\n2. How to reduce expenses\n3. What is a budget\n4. How to track spending\n5. What is overspending\n6. Emergency fund\n7. Financial goals\n8. Debt management\n\nJust ask me any of these questions!",

  "features": "✨ Our app features:\n1. Track income and expenses\n2. Set monthly budgets\n3. Get overspending alerts\n4. View spending analytics\n5. Filter transactions\n6. Generate reports\n7. AI financial insights\n8. 24/7 chatbot support",

  "what can you do": "✨ I can help you with:\n1. How to save money\n2. How to reduce expenses\n3. What is a budget\n4. How to track spending\n5. What is overspending\n6. Emergency fund\n7. Financial goals\n8. Debt management\n\nJust ask me any of these questions!",
};

// Get chatbot response
const getChatbotResponse = (userMessage) => {
  try {
    // Convert message to lowercase for matching
    const message = userMessage.toLowerCase().trim();

    // Check for exact match first
    if (chatbotKnowledge[message]) {
      return chatbotKnowledge[message];
    }

    // Check for partial matches
    for (const [key, value] of Object.entries(chatbotKnowledge)) {
      if (message.includes(key) || key.includes(message)) {
        return value;
      }
    }

    // If no match found, return default response
    return "🤔 I'm not sure about that. Try asking me about:\n- How to save money\n- How to reduce expenses\n- What is a budget\n- How to track spending\n- What is overspending\n- Emergency fund\n- Financial goals\n- Debt management\n\nOr type 'help' to see all topics!";
  } catch (error) {
    console.error("Error getting chatbot response:", error.message);
    throw new Error("Could not process chatbot message");
  }
};

module.exports = { getChatbotResponse };
