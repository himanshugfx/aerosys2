export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  author: {
    name: string
    avatar: string
    role: string
  }
  date: string
  readTime: string
  category: string
  tags: string[]
  image: string
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'india-industrial-landscape',
    title: 'Beyond Limits: How Indigenous Drone Tech is Revolutionizing Industrial Landscape',
    excerpt:
      'Discover how UAV technology is revolutionizing construction site monitoring and surveying, reducing costs and improving accuracy.',
    content: `
      <p>The promise of a $5,000 crore drone market by 2030 rings hollow when 60% of core components still arrive on ships from China. For industrial leaders across India, this isn't just a statistic—it's the barrier standing between their operations and the transformative efficiency that drone technology promises. But here's what most don't realize: a new generation of Made in India drones is quietly rewriting this narrative.
 <br><br>
<strong>The Hidden Crisis Costing Indian Industries Crores</strong><br>
India's industrial sectors face a perfect storm of inefficiency. Traditional surveying methods that take 3-5 weeks to cover 600-700 acres can now be completed by drones in a single day. Yet, industries continue hemorrhaging resources because:
<ul>
<li><strong>The Surveying Bottleneck:</strong> A highway expansion project in Karnataka required over 10 days with conventional surveying methods—the same task took just 2 days with drone-based mapping. Across construction, mining, and infrastructure, traditional ground surveys demand teams of 4+ skilled personnel, expensive equipment, and weeks of labor-intensive data collection.</li>
<li><strong>The Import Dependency Trap:</strong> Despite being home to 515 drone companies, India's critical drone components remain dangerously dependent on foreign suppliers. A staggering 39% of flight controllers come from China, rising to 90% for smaller drones. This dependency doesn't just inflate costs—it creates supply chain vulnerabilities that can halt entire projects overnight.</li>
<li><strong>The Security Blind Spot:</strong> With regional security threats intensifying post-2024, industries operating near sensitive borders face mounting surveillance challenges. Manual monitoring of vast terrains is neither scalable nor sustainable, yet most imported solutions raise legitimate data security concerns.</li>
</ul>
 <br> <br>
<strong>The Numbers That Should Alarm Every Industrial Leader</strong><br>
The economic impact of these inefficiencies is staggering: Challenge	Traditional Approach	Impact
<ul>
<li>Site Survey (100 acres)	3-5 days, 4+ personnel	40% higher budget costs</li>
<li>Infrastructure Inspection	₹4,600+ per inspection	18x more expensive than drone alternatives</li>
<li>Annual Survey Delays	7-10 days average	Project timeline overruns</li>
<li>Component Import Dependency	60%+ from foreign sources	Supply chain vulnerability</li>
</ul>
<br>
India's commercial drone market stands at USD 878.53 million in 2025, projected to reach USD 1,430 million by 2031 at 8.46% CAGR. Yet, the country captures less than 1% of the global drone market—a gap that represents both a challenge and a massive opportunity for those who act decisively.
The drone surveying and mapping segment has emerged as the dominant application, driven by infrastructure development, land surveys, urban planning, and environmental monitoring. Industries that fail to embrace this transformation aren't just losing efficiency—they're ceding competitive ground to rivals who have.
 <br><br>
<strong> The Indigenous Solution Rising from IIT Kanpur </strong><br>
At the intersection of academic excellence and industrial innovation stands Aerosys Aviation, a UAV manufacturer in India backed by SIIC IIT Kanpur—India's leading deep-tech incubator. Since 2020, Aerosys has been engineering drone solutions that address India's unique industrial challenges with world-class technology benchmarks through continuous drone intelligence, hardware optimization, and design innovation.
Unlike assembled solutions that merely repackage imported components, Aerosys develops truly indigenous drone platforms designed specifically for Indian terrain, regulatory requirements, and operational realities. Their approach combines design thinking, creativity, innovation, and analytical methods to solve complex problems and deliver timeless experiences for partners across agriculture, industrial, environmental, and public sectors.


<br><br><strong>The Vedansh Mapping Drone: Precision Engineering for Survey Excellence</strong><br>
The Vedansh Mapping Drone represents the pinnacle of commercial drone services in India for surveying and mapping applications. This micro-category quadcopter is built exclusively for high-precision surveying with:
<ul>
<li>•	40-minute endurance using dual battery pack technology for extended operations</li>
<li>•	30 km communication range ensuring connectivity across vast project sites</li>
<li>•	PPK-enabled dual-frequency GNSS system delivering superior mapping accuracy</li>
<li>•	24-megapixel RGB camera with APS-C CMOS Sony sensor for detailed imagery</li>
<li>•	1 sq km coverage at 120m altitude in a single flight</li>
<li>•	Carbon composite construction optimizing weight without compromising durability</li>
</ul>
The Vedansh UAV transforms GIS survey drone operations by enabling what traditional methods simply cannot deliver: rapid, accurate, and cost-effective topographic mapping, infrastructure monitoring, and environmental assessment.


<br> <br><strong>The Shaurya Surveillance Drone: Security Reimagined</strong><br>
For industries requiring robust surveillance capabilities, the Shaurya delivers advanced monitoring specifically designed for high-altitude operations:
<ul>
<li>•	60+ minute flight time for extended surveillance missions</li>
<li>•	EO/IR dual sensor camera covering day and night surveillance requirements</li>
<li>•	10x optical zoom and thermal imaging capability for detailed target identification</li>
<li>•	Object tracking and terrain following for autonomous operations</li>
<li>•	Front and back obstacle avoidance sensors ensuring safe navigation</li>
<li>•	8 km communication range with swappable payload systems</li>
</ul>
This Made in India surveillance platform eliminates the data security concerns inherent in foreign alternatives while delivering performance that meets and exceeds international standards.
 <br><br>
<strong>Proven Performance Across India's Industrial Landscape</strong><br>
Aerosys Aviation's solutions aren't theoretical—they're transforming operations across critical sectors:
<ul>
<li><strong>Traffic Management & Urban Planning:</strong> Drone-enabled monitoring provides real-time traffic flow analysis and urban infrastructure assessment, enabling smarter city planning decisions.</li>
<li><strong>Construction & Infrastructure:</strong> From site surveys to progress monitoring, drones deliver centimeter-level accuracy while eliminating the safety risks of manual inspections in hazardous zones.</li>
<li><strong>Agriculture & Environmental Monitoring:</strong> Precision farming through crop health monitoring, irrigation optimization, and livestock management transforms agricultural productivity.</li>
<li><strong>Mining & Resource Management:</strong> Exceptional data collection capabilities enhance safety protocols while improving operational productivity across mining operations.</li>
<li><strong>Border Security & Surveillance:</strong> Advanced payload systems enable continuous monitoring of vulnerable boundaries without the enormous human resources traditionally required.</li>
<li><strong>Oil, Gas & Railways:</strong> Cost-effective inspections improve quality while increasing worker safety and reducing the high costs of manual reviews.</li>
</ul>
The evidence speaks clearly: industries embracing indigenous drone technology report 30-50% cost savings compared to conventional survey methods, with 10x faster data collection turnaround.
 <br><br>
<strong>Transform Your Operations Today</strong>
The choice is clear: continue bleeding resources through outdated methods, or join the growing number of Indian industries that have embraced indigenous drone solutions.
Aerosys Aviation offers comprehensive commercial drone services in India including:
<ul>
<li>•	Surveying and Mapping with centimeter-level precision</li>
<li>•	Safety and Security monitoring for industrial and sensitive areas</li>
<li>•	Infrastructure Inspection across railways, pipelines, and power installations</li>
<li>•	Aerial Photography and Videography for documentation and analysis</li>
</ul>
</p>
    `,
    author: {
      name: 'Mr. XYZ',
      avatar: '/images/logo.png',
      role: 'XYZ Officer',
    },
    date: '2025-11-15',
    readTime: '10 min read',
    category: 'Aerosys Aviation',
    tags: ['Surveying', 'Construction', 'Mining', 'Infrastructure', 'Agriculture', 'Border Security', 'Oil, Gas & Railways', 'Technology', 'UAV'],
    image: '/images/blog/construction-survey.png',
    featured: true,
  },
  {
    slug: 'precision-agriculture-drones',
    title: 'Precision Agriculture: How Drones Are Transforming Farming',
    excerpt:
      'Explore the impact of drone technology on modern agriculture, from crop monitoring to precision spraying and yield optimization.',
    content: `
      <p>Agriculture is one of the most promising sectors for drone technology adoption. With the global population growing and the need for sustainable farming practices increasing, drones offer farmers powerful tools to optimize crop yields while minimizing environmental impact.</p>
      
      <h2>The Agricultural Revolution</h2>
      <p>Precision agriculture leverages data-driven insights to make informed decisions about crop management. Drones equipped with multispectral cameras can detect plant health issues invisible to the naked eye, allowing farmers to take corrective action before problems escalate.</p>
      
      <h2>Key Applications</h2>
      <ul>
        <li><strong>Crop Health Monitoring:</strong> Identify stressed plants and disease outbreaks early</li>
        <li><strong>Irrigation Management:</strong> Optimize water usage by identifying areas needing irrigation</li>
        <li><strong>Pest Detection:</strong> Spot pest infestations before they spread</li>
        <li><strong>Yield Estimation:</strong> Predict harvest yields with greater accuracy</li>
        <li><strong>Precision Spraying:</strong> Apply fertilizers and pesticides only where needed</li>
      </ul>
      
      <h2>Environmental Benefits</h2>
      <p>By enabling targeted application of inputs, drones help reduce chemical usage by up to 40%, leading to more sustainable farming practices and reduced environmental impact. This precision approach also translates to significant cost savings for farmers.</p>
      
      <h2>Case Study: Success in the Field</h2>
      <p>A recent deployment of our agricultural drones in Punjab helped farmers increase crop yields by 15% while reducing water consumption by 25%. The combination of regular monitoring and data-driven decision-making proved transformative for the farming community.</p>
    `,
    author: {
      name: 'Mr. XYZ',
      avatar: '/images/logo.png',
      role: 'XYZ Officer',
    },
    date: '2025-11-10',
    readTime: '6 min read',
    category: 'Agriculture',
    tags: ['Agriculture', 'Precision Farming', 'Sustainability', 'Innovation'],
    image: '/images/blog/agriculture.png',
    featured: true,
  },
  {
    slug: 'infrastructure-inspection-safety',
    title: 'Enhancing Infrastructure Safety Through Drone Inspections',
    excerpt:
      'Learn how drone-based inspections are making infrastructure maintenance safer, faster, and more cost-effective than ever before.',
    content: `
      <p>Infrastructure inspection is a critical but often dangerous task. Traditional methods require inspectors to work at heights or in hazardous environments, putting lives at risk. Drone technology is changing this paradigm, offering a safer and more efficient alternative.</p>
      
      <h2>The Challenge of Infrastructure Inspection</h2>
      <p>Bridges, towers, power lines, and other critical infrastructure require regular inspection to ensure public safety. However, these inspections are often expensive, time-consuming, and dangerous. Drones eliminate many of these challenges while providing superior data quality.</p>
      
      <h2>Advantages of Drone Inspections</h2>
      <ul>
        <li><strong>Worker Safety:</strong> Eliminate the need for workers to access dangerous locations</li>
        <li><strong>Comprehensive Coverage:</strong> Capture every angle and detail with high-resolution cameras</li>
        <li><strong>Thermal Imaging:</strong> Detect hidden issues like heat loss or electrical faults</li>
        <li><strong>Documentation:</strong> Create detailed visual records for compliance and analysis</li>
        <li><strong>Reduced Downtime:</strong> Complete inspections without shutting down operations</li>
      </ul>
      
      <h2>Technology in Action</h2>
      <p>Our Shaurya drone is specifically designed for infrastructure inspection, featuring advanced stabilization systems, high-resolution cameras, and thermal imaging capabilities. It can operate in challenging weather conditions and capture data that would be impossible to obtain through traditional methods.</p>
      
      <h2>Looking Forward</h2>
      <p>The integration of AI and machine learning is taking drone inspections to the next level. Automated defect detection algorithms can identify cracks, corrosion, and other issues with remarkable accuracy, enabling predictive maintenance and preventing catastrophic failures.</p>
    `,
    author: {
      name: 'Mr. XYZ',
      avatar: '/images/logo.png',
      role: 'XYZ Officer',
    },
    date: '2025-11-05',
    readTime: '5 min read',
    category: 'Infrastructure',
    tags: ['Infrastructure', 'Safety', 'Inspection', 'Technology'],
    image: '/images/blog/infrastructure.png',
    featured: false,
  },
]

// Helper functions
export function getAllPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug: string, category: string, limit: number = 3): BlogPost[] {
  return blogPosts
    .filter((post) => post.slug !== currentSlug && post.category === category)
    .slice(0, limit)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category)
}

export function getAllCategories(): string[] {
  const categories = blogPosts.map((post) => post.category)
  return Array.from(new Set(categories))
}
