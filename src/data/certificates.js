/*
PROGRAM NAME: certificates.js
DESCRIPTION: Verified academic and technical certificates with preview thumbnails.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import certAgentblazerImg from '../assets/certificates/agentblazer-championship.png';
import certCisco1Img from '../assets/certificates/exploring-networks-cisco-packet-tracer.png';
import certCisco2Img from '../assets/certificates/getting-started-cisco-packet-tracer.png';
import certLinuxImg from '../assets/certificates/introduction-to-linux.png';
import certJavaImg from '../assets/certificates/java-foundations-award.png';
import certGitImg from '../assets/certificates/learning-git-and-github.png';
import certDbImg from '../assets/certificates/programming-foundations-databases.png';
import certPythonDsImg from '../assets/certificates/python-data-structures-stacks-queues.png';
import certReactImg from '../assets/certificates/react-essential-training.png';
import certTechBrgyImg from '../assets/certificates/tech-brgy-summit.png';

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Cloud & Networking',
  'Software & Data',
  'Web, Git & Leadership',
];

export const CERTIFICATES = [
  {
    id: 'cert-linux',
    title: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    category: 'Cloud & Networking',
    year: '2025',
    image: certLinuxImg,
  },
  {
    id: 'cert-cisco-1',
    title: 'Exploring Networking with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    category: 'Cloud & Networking',
    year: '2026',
    image: certCisco1Img,
  },
  {
    id: 'cert-cisco-2',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    category: 'Cloud & Networking',
    year: '2026',
    image: certCisco2Img,
  },
  {
    id: 'cert-react',
    title: 'React Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certReactImg,
  },
  {
    id: 'cert-git',
    title: 'Learning Git and GitHub',
    issuer: 'LinkedIn Learning',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certGitImg,
  },
  {
    id: 'cert-db',
    title: 'Programming Foundations: Databases',
    issuer: 'LinkedIn Learning',
    category: 'Software & Data',
    year: '2026',
    image: certDbImg,
  },
  {
    id: 'cert-java',
    title: 'Java Foundations — Award of Completion',
    issuer: 'Oracle Academy',
    category: 'Software & Data',
    year: '2026',
    image: certJavaImg,
  },
  {
    id: 'cert-python-ds',
    title: 'Python Data Structures: Stacks, Queues & Deques',
    issuer: 'LinkedIn Learning',
    category: 'Software & Data',
    year: '2026',
    image: certPythonDsImg,
  },
  {
    id: 'cert-agentblazer',
    title: 'Agentblazer Champion Workshop',
    issuer: 'SmartBridge & Salesforce Partner',
    category: 'Web, Git & Leadership',
    year: '2025',
    image: certAgentblazerImg,
  },
  {
    id: 'cert-tech-brgy',
    title: 'Tech Barangay: AWS x WordPress x Notion',
    issuer: 'AWS SBG-APC & JPCS-APC',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certTechBrgyImg,
  },
];
