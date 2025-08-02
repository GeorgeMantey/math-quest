import ZAI from 'z-ai-web-dev-sdk'

export interface AIGeneratedExercise {
  question: string
  answer: string
  explanation: string
  difficulty: number
  type: 'MULTIPLE_CHOICE' | 'NUMERICAL_ANSWER' | 'TEXT_ANSWER' | 'TRUE_FALSE' | 'FILL_IN_BLANK'
  options?: string[]
}

export interface LearningRecommendation {
  conceptId: string
  reason: string
  priority: 'high' | 'medium' | 'low'
}

export interface PersonalizedLearningPath {
  recommendedConcepts: LearningRecommendation[]
  suggestedDifficulty: number
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading'
}

class AIService {
  private zai: any = null

  async initialize() {
    try {
      this.zai = await ZAI.create()
      console.log('AI Service initialized successfully')
    } catch (error) {
      console.error('Failed to initialize AI Service:', error)
      throw error
    }
  }

  async generateExercise(
    conceptTitle: string,
    conceptDefinition: string,
    difficulty: number = 2,
    exerciseType: string = 'MULTIPLE_CHOICE',
    language: 'en' | 'ar' = 'en'
  ): Promise<AIGeneratedExercise> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const prompt = language === 'en' 
        ? `Generate a ${exerciseType.toLowerCase().replace('_', ' ')} mathematics exercise for Grade 7 students about the concept: "${conceptTitle}".

Concept Definition: ${conceptDefinition}

Difficulty level: ${difficulty}/5 (where 1 is easiest and 5 is hardest)

Please generate:
1. A clear, age-appropriate question
2. The correct answer
3. A step-by-step explanation that helps students understand the concept
4. Keep the question suitable for UAE students when possible

Format your response as JSON with the following structure:
{
  "question": "the question text",
  "answer": "the correct answer",
  "explanation": "step-by-step explanation",
  "difficulty": ${difficulty},
  "type": "${exerciseType}"
}

${exerciseType === 'MULTIPLE_CHOICE' ? 'Also include 4 options (one correct, three incorrect) in an "options" array.' : ''}`
        : `قم بإنشاء تمرين رياضيات من نوع ${exerciseType.toLowerCase().replace('_', ' ')} لطلاب الصف السابع حول المفهوم: "${conceptTitle}".

تعريف المفهوم: ${conceptDefinition}

مستوى الصعوبة: ${difficulty}/5 (حيث 1 هو الأسهل و5 هو الأصعب)

يرجى إنشاء:
1. سؤال واضح ومناسب للعمر
2. الإجابة الصحيحة
3. شرح خطوة بخطوة يساعد الطلاب على فهم المفهوم
4. حافظ على ملاءمة السؤال لطلاب الإمارات عند الإمكان

قم بتنسيق إجابتك كـ JSON بالهيكل التالي:
{
  "question": "نص السؤال",
  "answer": "الإجابة الصحيحة",
  "explanation": "شرح خطوة بخطوة",
  "difficulty": ${difficulty},
  "type": "${exerciseType}"
}

${exerciseType === 'MULTIPLE_CHOICE' ? 'أيضًا قم بتضمين 4 خيارات (واحد صحيح وثلاثة غير صحيحة) في مصفوفة "options".' : ''}`

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'en' 
              ? 'You are an expert mathematics teacher for Grade 7 students in the UAE. You create engaging, culturally relevant math problems with clear explanations.'
              : 'أنت معلم رياضيات خبير لطلاب الصف السابع في الإمارات. تنشئ مسائل رياضيات جذابة وثقافيًا ذات صلة مع شروحات واضحة.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      const responseContent = completion.choices[0]?.message?.content
      if (!responseContent) {
        throw new Error('No response from AI')
      }

      // Parse JSON response with error handling
      let exerciseData
      try {
        exerciseData = JSON.parse(responseContent)
      } catch (parseError) {
        console.error('Failed to parse AI response as JSON:', parseError)
        console.error('Response content:', responseContent)
        throw new Error('AI response was not in valid JSON format')
      }
      return exerciseData as AIGeneratedExercise

    } catch (error) {
      console.error('Error generating exercise:', error)
      throw new Error('Failed to generate exercise')
    }
  }

  async generatePersonalizedLearningPath(
    studentPerformance: Array<{
      conceptId: string
      conceptTitle: string
      score: number
      timeSpent: number
      attempts: number
    }>,
    currentLanguage: 'en' | 'ar' = 'en'
  ): Promise<PersonalizedLearningPath> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const performanceSummary = studentPerformance.map(p => 
        `${p.conceptTitle}: Score ${p.score}%, Time ${p.timeSpent}min, Attempts ${p.attempts}`
      ).join('\n')

      const prompt = currentLanguage === 'en'
        ? `Based on the following student performance data, generate a personalized learning path for a Grade 7 mathematics student:

Performance Summary:
${performanceSummary}

Analyze the student's performance and provide:
1. A list of recommended concepts to focus on, with reasons for each recommendation
2. A suggested difficulty level for new exercises (1-5)
3. The student's likely learning style based on their performance patterns

Format your response as JSON:
{
  "recommendedConcepts": [
    {
      "conceptId": "concept_id",
      "reason": "reason for recommendation",
      "priority": "high|medium|low"
    }
  ],
  "suggestedDifficulty": number,
  "learningStyle": "visual|auditory|kinesthetic|reading"
}`
        : `بناءً على بيانات أداء الطالب التالية، قم بإنشاء مسار تعلم مخصص لطالب رياضيات في الصف السابع:

ملخص الأداء:
${performanceSummary}

حلل أداء الطالب وقدم:
1. قائمة بالمفاهيم الموصى بالتركيز عليها، مع أسباب كل توصية
2. مستوى صعوبة مقترح للتمارين الجديدة (1-5)
3. أسلوب تعلم الطالب المحتمل بناءً على أنماط أدائه

قم بتنسيق إجابتك كـ JSON:
{
  "recommendedConcepts": [
    {
      "conceptId": "concept_id",
      "reason": "سبب التوصية",
      "priority": "high|medium|low"
    }
  ],
  "suggestedDifficulty": number,
  "learningStyle": "visual|auditory|kinesthetic|reading"
}`

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: currentLanguage === 'en'
              ? 'You are an expert educational AI specializing in mathematics learning for Grade 7 students in the UAE. You provide personalized learning recommendations.'
              : 'أنت ذكاء اصطناعي تعليمي متخصص في تعلم الرياضيات لطلاب الصف السابع في الإمارات. تقدم توصيات تعلم مخصصة.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      const responseContent = completion.choices[0]?.message?.content
      if (!responseContent) {
        throw new Error('No response from AI')
      }

      // Parse JSON response with error handling
      let pathData
      try {
        pathData = JSON.parse(responseContent)
      } catch (parseError) {
        console.error('Failed to parse AI response as JSON:', parseError)
        console.error('Response content:', responseContent)
        throw new Error('AI response was not in valid JSON format')
      }
      return pathData as PersonalizedLearningPath

    } catch (error) {
      console.error('Error generating learning path:', error)
      throw new Error('Failed to generate learning path')
    }
  }

  async generateExplanation(
    question: string,
    studentAnswer: string,
    correctAnswer: string,
    conceptTitle: string,
    language: 'en' | 'ar' = 'en'
  ): Promise<string> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const prompt = language === 'en'
        ? `A student answered the following mathematics question incorrectly:

Question: ${question}
Student's Answer: ${studentAnswer}
Correct Answer: ${correctAnswer}
Concept: ${conceptTitle}

Please generate a helpful, encouraging explanation that:
1. Acknowledges the student's effort
2. Explains why the correct answer is right
3. Clarifies any misconceptions in the student's answer
4. Provides a step-by-step approach to solve similar problems
5. Is culturally relevant to UAE students when possible

Keep the explanation clear, concise, and suitable for a Grade 7 student.`
        : `أجاب الطالب على السؤال الرياضي التالي بشكل غير صحيح:

السؤال: ${question}
إجابة الطالب: ${studentAnswer}
الإجابة الصحيحة: ${correctAnswer}
المفهوم: ${conceptTitle}

يرجى إنشاء شرح مفيد ومشجع يوضح:
1. يقدر مجهود الطالب
2. يشرح لماذا الإجابة الصحيحة هي الصحيحة
3. يوضح أي مفاهيم خاطئة في إجابة الطالب
4. يوفر نهجًا خطوة بخطوة لحل المسائل المشابهة
5. يكون ذا صلة ثقافية بطلاب الإمارات عند الإمكان

حافظ على الشرح واضحًا وموجزًا ومناسبًا لطالب الصف السابع.`

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'en'
              ? 'You are a patient and supportive mathematics teacher for Grade 7 students in the UAE. You provide clear, encouraging explanations.'
              : 'أنت معلم رياضيات صبور وداعم لطلاب الصف السابع في الإمارات. تقدم شروحات واضحة ومشجعة.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 800
      })

      return completion.choices[0]?.message?.content || 'Unable to generate explanation.'

    } catch (error) {
      console.error('Error generating explanation:', error)
      throw new Error('Failed to generate explanation')
    }
  }

  async generateUAEExample(
    conceptTitle: string,
    conceptDefinition: string,
    language: 'en' | 'ar' = 'en'
  ): Promise<string> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const prompt = language === 'en'
        ? `Generate a real-world example of how the mathematical concept "${conceptTitle}" is used in the United Arab Emirates.

Concept Definition: ${conceptDefinition}

The example should:
1. Be relevant to UAE culture, geography, economy, or daily life
2. Be appropriate for Grade 7 students
3. Clearly demonstrate the practical application of the concept
4. Be specific and relatable
5. Include a specific mathematical problem with solution

Examples could include:
- Shopping in Dubai malls (calculating discounts, taxes)
- Construction in Abu Dhabi (measurements, geometry)
- Transportation between emirates (distance, speed, time)
- Traditional souks or markets (ratios, proportions)
- Modern architecture like Burj Khalifa (height, scale)
- Desert activities or oasis farming (area, volume)
- Currency and finance (percentages, interest)
- Weather and temperature (conversions, averages)

Provide a clear, engaging example with:
1. A realistic scenario
2. A specific mathematical question
3. Step-by-step solution
4. Real-world context that UAE students can connect with.`
        : `قم بإنشاء مثال واقعي لكيفية استخدام المفهوم الرياضي "${conceptTitle}" في دولة الإمارات العربية المتحدة.

تعريف المفهوم: ${conceptDefinition}

يجب أن يكون المثال:
1. ذا صلة بثقافة الإمارات وجغرافيتها واقتصادها أو الحياة اليومية
2. مناسبًا لطلاب الصف السابع
3. يوضح بوضوح التطبيق العملي للمفهوم
4. محددًا وقريبًا من الواقع
5. يتضمن مسألة رياضية محددة مع الحل

يمكن أن تشمل الأمثلة:
- التسوق في مراكز التسوق في دبي (حساب الخصومات، الضرائب)
- البناء في أبوظبي (القياسات، الهندسة)
- النقل بين الإمارات (المسافة، السرعة، الوقت)
- الأسواق التقليدية أو الأسواق (النسب، التناسب)
- الهندسة المعمارية الحديثة مثل برج خليفة (الارتفاع، المقياس)
- أنشطة الصحراء أو زراعة الواحات (المساحة، الحجم)
- العملة والتمويل (النسب المئوية، الفائدة)
- الطقس ودرجة الحرارة (التحويلات، المتوسطات)

قدم مثالًا واضحًا وجذابًا يتضمن:
1. سيناريو واقعي
2. سؤال رياضي محدد
3. حل خطوة بخطوة
4. سياق واقعي يمكن لطلاب الإمارات التواصل معه.`

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'en'
              ? 'You are GLM 4.5, an advanced AI expert in creating culturally relevant educational examples for Grade 7 students in the UAE. You specialize in connecting mathematical concepts to real-world UAE scenarios.'
              : 'أنت GLM 4.5، ذكاء اصطناعي متقدم وخبير في إنشاء أمثلة تعليمية ذات صلة ثقافية لطلاب الصف السابع في الإمارات. تتخصص في ربط المفاهيم الرياضية بالسيناريوهات الواقعية في الإمارات.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 800
      })

      return completion.choices[0]?.message?.content || 'Unable to generate UAE example.'

    } catch (error) {
      console.error('Error generating UAE example:', error)
      throw new Error('Failed to generate UAE example')
    }
  }

  async solveUAEProblem(
    question: string,
    difficulty: number = 2,
    topic: string = 'General Mathematics',
    language: 'en' | 'ar' = 'en'
  ): Promise<{
    question: string
    answer: string
    explanation: string
    steps: string[]
    uaeContext: string
  }> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const prompt = language === 'en'
        ? `Solve this Grade 7 mathematics problem with UAE context using GLM 4.5:

Question: ${question}
Topic: ${topic}
Difficulty Level: ${difficulty}/5

Please provide a comprehensive solution that:
1. Shows step-by-step mathematical reasoning
2. Explains each step clearly
3. Connects the solution to UAE real-world context
4. Uses culturally relevant examples when possible
5. Provides the final answer with proper units

Format your response as JSON:
{
  "question": "${question}",
  "answer": "the final numerical answer with units",
  "explanation": "detailed explanation connecting to UAE context",
  "steps": [
    "Step 1: description",
    "Step 2: description",
    "Step 3: description"
  ],
  "uaeContext": "how this relates to UAE real-world applications"
}`
        : `حل هذه المسألة الرياضية للصف السابع بسياق الإمارات باستخدام GLM 4.5:

السؤال: ${question}
الموضوع: ${topic}
مستوى الصعوبة: ${difficulty}/5

يرجى تقديم حل شامل يتضمن:
1. عرض الاستدلال الرياضي خطوة بخطوة
2. شرح كل خطوة بوضوح
3. ربط الحل بسياق الإمارات الواقعي
4. استخدام أمثلة ذات صلة ثقافية عند الإمكان
5. تقديم الإجابة النهائية بالوحدات الصحيحة

قم بتنسيق إجابتك كـ JSON:
{
  "question": "${question}",
  "answer": "الإجابة الرقمية النهائية بالوحدات",
  "explanation": "شرح مفصل يربط بسياق الإمارات",
  "steps": [
    "الخطوة 1: الوصف",
    "الخطوة 2: الوصف",
    "الخطوة 3: الوصف"
  ],
  "uaeContext": "كيف يرتبط هذا بتطبيقات الإمارات الواقعية"
}`

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'en'
              ? 'You are GLM 4.5, an advanced AI mathematics tutor specializing in UAE educational curriculum. You provide clear, step-by-step solutions with cultural context relevant to UAE students.'
              : 'أنت GLM 4.5، معلم رياضيات متقدم بالذكاء الاصطناعي متخصص في المنهج التعليمي الإماراتي. تقدم حلولًا واضحة خطوة بخطوة مع سياق ثقافي ذي صلة بطلاب الإمارات.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      const responseContent = completion.choices[0]?.message?.content
      if (!responseContent) {
        throw new Error('No response from AI')
      }

      // Parse JSON response with error handling
      let solutionData
      try {
        solutionData = JSON.parse(responseContent)
      } catch (parseError) {
        console.error('Failed to parse AI response as JSON:', parseError)
        console.error('Response content:', responseContent)
        throw new Error('AI response was not in valid JSON format')
      }
      return solutionData

    } catch (error) {
      console.error('Error solving UAE problem:', error)
      throw new Error('Failed to solve UAE problem')
    }
  }
}

export const aiService = new AIService()