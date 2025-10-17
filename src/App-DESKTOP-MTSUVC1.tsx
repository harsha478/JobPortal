import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import FindJobs from './Pages/FindJobsPage';
import { Divider } from "@mantine/core";
import '@mantine/tiptap/styles.css';
import '@mantine/dates/styles.css';
import './App.css';
import { MantineProvider, createTheme} from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import HomePage from './Pages/HomePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TalentProfilePage from './Pages/TalentProfilePage';
import FindTalentPage from "./Pages/FindTalentPage";
import PostJobPage from "./Pages/PostJobPage";
import JobDescPage from "./Pages/JobDescPage";
import ApplyJobPage from "./Pages/ApplyJobPage";
import CompanyPage from "./Pages/CompanyPage";
import PostedJobPage from "./Pages/PostedJobPage";
import JobHistoryPage from "./Pages/JobHistoryPage";
import SignUpPage from "./Pages/SignUpPage";
import ProfilePage from "./Pages/ProfilePage";
function App() {
  const theme = createTheme({
    focusRing:"never",
    primaryColor: 'brightSun',
    primaryShade:4,
    colors: {
      'brightSun': ['#fffbeb','#fff3c6','#ffe588','#ffd149','#ffbd20','#f99b07','#dd7302','#b75006','#943c0c','#7a330d','#461902',
      ],
      'mineShaft': ['#f6f6f6','#e7e7e7','#d1d1d1','#b0b0b0','#888888','#6d6d6d','#5d5d5d','#4f4f4f','#454545','#3d3d3d','#2d2d2d',],

    },
    fontFamily: "poppins, sans-serif"
  })
  return (
    <MantineProvider defaultColorScheme='dark' theme={theme} >
      <BrowserRouter>
      <div className='relative'>
        <Header/>
      <Routes>
        <Route path='/find-jobs' element={<FindJobs/>}/>
        <Route path='/find-talent' element={<FindTalentPage/>}/>
        <Route path='/jobs' element={<JobDescPage/>}/>
        <Route path='/company' element={<CompanyPage/>}/>
        <Route path='/posted-job' element={<PostedJobPage/>}/>
        <Route path='/job-history' element={<JobHistoryPage/>}/>
        <Route path='/apply-job' element={<ApplyJobPage/>}/>
        <Route path='/post-job' element={<PostJobPage/>}/>
        <Route path='/signup' element={<SignUpPage/>}/>
        <Route path='/talent-profile' element={<TalentProfilePage/>}/>
        <Route path='*' element={<HomePage/>} />
      </Routes>
      <Footer/>
      </div>
      </BrowserRouter>
    </MantineProvider>

  );
}

export default App;
