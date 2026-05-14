// Singletons (one document only)
import siteSettings from './singletons/siteSettings';
import homePage from './singletons/homePage';
import aboutPage from './singletons/aboutPage';
import classesPage from './singletons/classesPage';
import supportPage from './singletons/supportPage';
import contactPage from './singletons/contactPage';

// Documents (multiple instances)
import project from './documents/project';

// Objects (used inside other documents)
import classType from './objects/classType';
import downloadFile from './objects/downloadFile';

export const schemaTypes = [
  // singletons
  siteSettings,
  homePage,
  aboutPage,
  classesPage,
  supportPage,
  contactPage,
  // documents
  project,
  // objects
  classType,
  downloadFile,
];
