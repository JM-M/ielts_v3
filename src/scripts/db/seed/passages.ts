import { db } from "@/db";
import { passage } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

export async function seedPassages(testId: string) {
  // Create passages
  const passages = [
    {
      id: uuidv4(),
      testId,
      part: "1",
      title: "Academic Reading Passage 1",
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The history of artificial intelligence dates back to ancient times when philosophers first contemplated the nature of human thought and consciousness. The modern era of AI began in the 1950s with the development of the first computer programs designed to simulate human intelligence. These early systems were based on symbolic logic and rule-based reasoning, marking the beginning of what would become a revolutionary field in computer science.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "During the 1960s and 1970s, AI research focused on developing expert systems that could replicate the decision-making processes of human specialists in fields such as medicine and engineering. These systems demonstrated that computers could indeed perform complex reasoning tasks, though they were limited by their reliance on pre-programmed rules and their inability to learn from experience. The period also saw significant advances in natural language processing, with systems that could understand and respond to basic human commands.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The 1980s marked a turning point with the emergence of machine learning approaches that allowed AI systems to improve their performance through experience. Neural networks, inspired by the structure of biological brains, became a central focus of research. These networks could recognize patterns in data and make predictions, leading to breakthroughs in areas such as computer vision and speech recognition. However, the limited computational power of the time constrained the complexity of these systems.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "In recent decades, the field has experienced unprecedented growth, driven by the availability of massive datasets and powerful computing resources. Deep learning techniques have enabled AI systems to achieve human-level performance in tasks ranging from image classification to natural language understanding. The development of large language models has revolutionized how we interact with AI, creating systems that can generate human-like text and engage in meaningful conversations.",
              },
            ],
          },
        ],
      }),
    },
    {
      id: uuidv4(),
      testId,
      part: "2",
      title: "Academic Reading Passage 2",
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Climate change represents one of the most significant challenges facing humanity in the 21st century. Scientific evidence overwhelmingly supports the conclusion that human activities, particularly the burning of fossil fuels, are the primary drivers of global warming. The consequences of climate change include rising sea levels, more frequent extreme weather events, and disruptions to ecosystems worldwide.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The greenhouse effect, a natural process that has maintained Earth's temperature for millions of years, has been intensified by human activities. Carbon dioxide, methane, and other greenhouse gases trap heat in the atmosphere, preventing it from escaping into space. Since the Industrial Revolution, atmospheric concentrations of these gases have increased dramatically, with carbon dioxide levels now exceeding 400 parts per million, the highest they have been in at least 800,000 years.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The impacts of climate change are already being felt across the globe. Arctic sea ice is melting at an unprecedented rate, threatening the survival of polar bears and other Arctic wildlife. Coral reefs are experiencing mass bleaching events due to rising ocean temperatures, endangering marine biodiversity. In many regions, changing precipitation patterns are affecting agricultural productivity, while rising sea levels are forcing coastal communities to consider relocation.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Addressing climate change requires coordinated global action. The Paris Agreement, adopted in 2015, represents a landmark international effort to limit global temperature rise to well below 2 degrees Celsius above pre-industrial levels. However, current national commitments fall short of this goal, necessitating more ambitious policies and rapid deployment of clean energy technologies. Individual actions, such as reducing energy consumption and choosing sustainable transportation options, also play a crucial role in mitigating climate change.",
              },
            ],
          },
        ],
      }),
    },
    {
      id: uuidv4(),
      testId,
      part: "3",
      title: "Academic Reading Passage 3",
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The development of renewable energy technologies has accelerated dramatically in recent decades, driven by concerns about climate change and energy security. Solar power, wind energy, and other renewable sources now provide a growing share of global electricity generation. These technologies offer the promise of sustainable energy production with minimal environmental impact.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Solar photovoltaic technology has experienced remarkable cost reductions, with the price of solar panels falling by more than 80% since 2010. This dramatic decrease has made solar energy competitive with fossil fuels in many markets, even without government subsidies. The efficiency of solar cells has also improved significantly, with modern panels converting more than 20% of incoming sunlight into electricity. Large-scale solar farms can now generate hundreds of megawatts of power, while rooftop installations allow individual households to become energy producers.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Wind energy has emerged as another major renewable energy source, with both onshore and offshore installations contributing to global electricity generation. Modern wind turbines are engineering marvels, with rotor diameters exceeding 150 meters and heights reaching 200 meters. Offshore wind farms, while more expensive to construct, benefit from stronger and more consistent winds, making them particularly valuable for coastal regions. The development of floating wind turbines has opened up new areas for development in deeper waters where traditional fixed-bottom installations are not feasible.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Despite the progress in renewable energy, significant challenges remain. Energy storage technologies, particularly batteries, need further development to address the intermittent nature of solar and wind power. Grid infrastructure must be upgraded to accommodate distributed generation and manage the flow of electricity from multiple sources. Additionally, the transition to renewable energy requires substantial investment and may face resistance from established fossil fuel industries. However, the long-term benefits of reduced greenhouse gas emissions and improved energy security make this transition essential for a sustainable future.",
              },
            ],
          },
        ],
      }),
    },
    {
      id: uuidv4(),
      testId,
      part: "4",
      title: "Academic Reading Passage 4",
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The human brain, weighing approximately 1.4 kilograms, is the most complex organ in the human body and arguably the most sophisticated structure in the known universe. Composed of approximately 86 billion neurons, each connected to thousands of others through trillions of synapses, the brain orchestrates every aspect of human experience, from basic bodily functions to the most abstract thoughts and emotions.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The brain's structure is organized into distinct regions, each responsible for specific functions. The cerebral cortex, the outer layer of the brain, is divided into four lobes: frontal, parietal, temporal, and occipital. The frontal lobe governs executive functions such as decision-making, planning, and impulse control. The parietal lobe processes sensory information and spatial awareness, while the temporal lobe handles memory, language, and auditory processing. The occipital lobe is primarily responsible for visual processing.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Neuroplasticity, the brain's ability to form new neural connections and reorganize itself, is fundamental to learning and memory. This remarkable capacity allows the brain to adapt to new experiences, recover from injuries, and develop new skills throughout life. Research has shown that even adult brains can generate new neurons in certain regions, particularly the hippocampus, which is crucial for memory formation. This discovery has challenged the long-held belief that neurogenesis ceases after childhood.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Understanding the brain presents one of the greatest scientific challenges of our time. Despite advances in neuroimaging techniques such as functional magnetic resonance imaging (fMRI) and positron emission tomography (PET), many aspects of brain function remain mysterious. The relationship between neural activity and conscious experience, often called the 'hard problem' of consciousness, continues to puzzle researchers. However, ongoing research into brain disorders such as Alzheimer's disease, depression, and schizophrenia is providing valuable insights into both normal and abnormal brain function, offering hope for improved treatments and prevention strategies.",
              },
            ],
          },
        ],
      }),
    },
  ];

  console.log("📚 Creating passages...");
  const insertedPassages =
    passages.length > 0
      ? await db.insert(passage).values(passages).returning()
      : [];

  console.log(`✅ Created ${insertedPassages.length} passages`);
  return insertedPassages;
}
