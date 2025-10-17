import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import FindJobs from './Pages/FindJobsPage';
import './App.css';
import { MantineProvider, createTheme} from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import HomePage from './Pages/HomePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FindJobsPage from "./Pages/FindJobsPage";
import TalentProfilePage from './Pages/TalentProfilePage';
import FindTalentPage from "./Pages/FindTalentPage";
import ApplyJobPage from "./Pages/ApplyJobPage";
import CompanyPage from "./Pages/CompanyPage";
import JobHistoryPage from "./Pages/JobHistoryPage";
import PostJobPage from "./Pages/PostJobPage";
import SignUpPage from "./Pages/SignUpPage";
import PostedJobPage from "./Pages/PostedJobPage";
import ProfilePage from "./Pages/ProfilePage";
function App() {
  const theme = createTheme({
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
        <Header/>
      <Routes>
        <Route path='/find-jobs' element={<FindJobsPage/>}/>
        <Route path='/find-jobs' element={<FindJobs/>}/>
        <Route path='/apply-job' element={<ApplyJobPage/>}/>
        <Route path='/find-talent' element={<FindTalentPage/>}/>
        <Route path='/talent-profile' element={<TalentProfilePage/>}/>
        <Route path='/company' element={<CompanyPage/>}/>
        <Route path='/job-history' element={<JobHistoryPage/>}/>
        <Route path="/posted-job" element={<PostedJobPage />} />
        <Route path='/post-job' element={<PostJobPage/>}/>
        <Route path='/signup' element={<SignUpPage/>}/>
        <Route path='/login' element={<SignUpPage/>}/>
        <Route path='/profile' element={<ProfilePage/>}/>
        <Route path='*' element={<HomePage/>} />
      </Routes>
      <Footer/>
      </BrowserRouter>
    </MantineProvider>

  );
}

export default App;
