import React, { createContext, useContext, useState, useEffect } from 'react';

const ContentContext = createContext();

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

export const ContentProvider = ({ children }) => {
  // Hero content state
  const [heroContent, setHeroContent] = useState({
    title: 'Precision Calibration for Healthcare Excellence',
    subtitle: 'Autocal Systems is a distinguished ISO/IEC 17025:2017, NABL, and AERB accredited company specializing in precision calibration for healthcare and industrial equipment. We ensure accuracy, compliance, and reliability across all your critical systems.',
    cta1: 'Request Service',
    cta2: 'Explore Solutions'
  });

  // Features content state
  const [featuresContent, setFeaturesContent] = useState([
    {
      name: 'Medical Equipment Calibration',
      description: 'Comprehensive calibration for diagnostic instruments, treatment devices, and monitoring equipment to uphold patient safety.',
      icon: 'BeakerIcon'
    },
    {
      name: 'Blood Bank Equipment',
      description: 'Precision calibration for temperature control, storage, and monitoring systems to ensure safe preservation of blood components.',
      icon: 'HeartIcon'
    },
    {
      name: 'Pathology Equipment',
      description: 'Calibration of analyzers, centrifuges, and microscopes, enabling confident and precise assessments.',
      icon: 'MagnifyingGlassIcon'
    },
    {
      name: 'Quality Assurance',
      description: 'Thorough quality assessments for diagnostic X-ray equipment to ensure accurate imaging and safety compliance.',
      icon: 'ShieldCheckIcon'
    }
  ]);

  // Company content state
  const [companyContent, setCompanyContent] = useState({
    about: 'For over two decades, we have been at the forefront of precision calibration and validation services, helping healthcare and industrial organizations maintain the highest standards of accuracy and compliance.',
    mission: 'To provide world-class calibration services that ensure accuracy, compliance, and reliability across all critical systems.',
    vision: 'To be the leading provider of precision calibration services in India, setting the standard for excellence in the industry.'
  });

  // Contact content state
  const [contactContent, setContactContent] = useState({
    email: 'autocalsystemsmed@gmail.com',
    phone: '+91-XXXXXXXXXX',
    address: 'Mumbai, India',
    hours: 'Monday - Friday: 9:00 AM - 6:00 PM'
  });

  // Blog posts state
  const [blogPosts, setBlogPosts] = useState([
    {
      id: '1',
      title: 'Understanding ISO/IEC 17025:2017 Standards',
      excerpt: 'Learn about the international standard for testing and calibration laboratories and how it ensures quality and reliability.',
      content: 'ISO/IEC 17025:2017 is the international standard that specifies the general requirements for the competence of testing and calibration laboratories...',
      author: 'Dr. Sarah Johnson',
      publishedAt: '2024-01-15',
      category: 'Standards',
      readTime: '5 min read'
    },
    {
      id: '2',
      title: 'Blood Bank Equipment Calibration Best Practices',
      excerpt: 'Essential guidelines for maintaining temperature control systems and ensuring safe preservation of blood components.',
      content: 'Blood bank equipment requires precise calibration to maintain the integrity of blood products...',
      author: 'Michael Chen',
      publishedAt: '2024-01-10',
      category: 'Medical',
      readTime: '7 min read'
    },
    {
      id: '3',
      title: 'Clean Room Validation Procedures',
      excerpt: 'Comprehensive guide to clean room validation and monitoring for pharmaceutical and medical device manufacturing.',
      content: 'Clean room validation is critical for maintaining controlled environments...',
      author: 'Dr. Emily Rodriguez',
      publishedAt: '2024-01-05',
      category: 'Validation',
      readTime: '6 min read'
    }
  ]);

  // Careers state
  const [careers, setCareers] = useState([
    {
      id: '1',
      title: 'Senior Calibration Engineer',
      department: 'Engineering',
      location: 'Mumbai, India',
      type: 'Full-time',
      experience: '5+ years',
      description: 'We are seeking an experienced calibration engineer to lead our technical team and ensure the highest standards of precision in our calibration services.',
      requirements: [
        'Bachelor\'s degree in Engineering or related field',
        '5+ years experience in calibration and metrology',
        'Knowledge of ISO/IEC 17025:2017 standards',
        'Strong technical and analytical skills',
        'Experience with medical equipment calibration',
        'Excellent communication and leadership skills'
      ],
      benefits: [
        'Competitive salary package',
        'Health insurance coverage',
        'Professional development opportunities',
        'Flexible working hours',
        'Performance bonuses'
      ],
      postedAt: '2024-01-15',
      applicationDeadline: '2024-02-15'
    },
    {
      id: '2',
      title: 'Field Service Technician',
      department: 'Field Services',
      location: 'Multiple Locations',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Join our field service team to provide on-site calibration services across various client locations. Travel required.',
      requirements: [
        'Diploma in Engineering or equivalent',
        '2+ years experience in equipment calibration',
        'Valid driver\'s license required',
        'Ability to travel extensively',
        'Strong problem-solving skills',
        'Customer service orientation'
      ],
      benefits: [
        'Travel allowances',
        'Company vehicle provided',
        'Overtime compensation',
        'Technical training programs',
        'Career advancement opportunities'
      ],
      postedAt: '2024-01-10',
      applicationDeadline: '2024-02-10'
    }
  ]);

  // Load content from localStorage on mount
  useEffect(() => {
    const savedHero = localStorage.getItem('heroContent');
    const savedFeatures = localStorage.getItem('featuresContent');
    const savedCompany = localStorage.getItem('companyContent');
    const savedContact = localStorage.getItem('contactContent');
    const savedBlogs = localStorage.getItem('blogPosts');
    const savedCareers = localStorage.getItem('careers');

    if (savedHero) setHeroContent(JSON.parse(savedHero));
    if (savedFeatures) setFeaturesContent(JSON.parse(savedFeatures));
    if (savedCompany) setCompanyContent(JSON.parse(savedCompany));
    if (savedContact) setContactContent(JSON.parse(savedContact));
    if (savedBlogs) setBlogPosts(JSON.parse(savedBlogs));
    if (savedCareers) setCareers(JSON.parse(savedCareers));
  }, []);

  // Save content to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('heroContent', JSON.stringify(heroContent));
  }, [heroContent]);

  useEffect(() => {
    localStorage.setItem('featuresContent', JSON.stringify(featuresContent));
  }, [featuresContent]);

  useEffect(() => {
    localStorage.setItem('companyContent', JSON.stringify(companyContent));
  }, [companyContent]);

  useEffect(() => {
    localStorage.setItem('contactContent', JSON.stringify(contactContent));
  }, [contactContent]);

  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('careers', JSON.stringify(careers));
  }, [careers]);

  const value = {
    heroContent,
    setHeroContent,
    featuresContent,
    setFeaturesContent,
    companyContent,
    setCompanyContent,
    contactContent,
    setContactContent,
    blogPosts,
    setBlogPosts,
    careers,
    setCareers
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
};
