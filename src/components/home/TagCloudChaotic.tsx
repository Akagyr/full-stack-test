import { motion } from 'framer-motion';

const skills = [
  'React',
  'Node.js',
  'TypeScript',
  'GraphQL',
  'CSS',
  'JavaScript',
  'Express',
  'PostgreSQL',
];

const colorVariants = [
  { bg: 'bg-blue-100', text: 'text-blue-600' },
  { bg: 'bg-blue-200', text: 'text-blue-700' },
  { bg: 'bg-indigo-100', text: 'text-indigo-600' },
  { bg: 'bg-indigo-200', text: 'text-indigo-700' },
  { bg: 'bg-purple-100', text: 'text-purple-600' },
  { bg: 'bg-purple-200', text: 'text-purple-700' },
  { bg: 'bg-violet-100', text: 'text-violet-600' },
  { bg: 'bg-violet-200', text: 'text-violet-700' },
];

export default function TagCloudChaotic() {
  return (
    <div className='relative w-full h-full overflow-hidden'>
      {skills.map((skill, i) => {
        const colorVariant = colorVariants[Math.floor(Math.random() * colorVariants.length)];
        return (
          <motion.div
            key={skill}
            className={`absolute px-3 py-1 ${colorVariant.bg} rounded-full text-sm`}
            initial={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
            }}
            animate={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            {skill}
          </motion.div>
        );
      })}
    </div>
  );
}
