import { Routes, Route } from 'react-router'
import Header from './components/Header'
import Footer from './components/footer'
import { HomePage } from './pages/Home'
import { SearchPage } from './pages/Search'
import {NotFoundPage} from './pages/404'
import { JobsDetail } from './pages/Detail'
import { Contact } from './pages/Contact'



function App() {
    
 
  return (
    <div>
      <Header/>
      <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path ="/search" element={<SearchPage/>}/>
      <Route path="/jobs/:id" element={<JobsDetail/>}/>
      <Route path="/contact" element={<Contact/>} />
      <Route path="*"  element={<NotFoundPage/>}/>
      </Routes>
     <Footer/>
    </div>
  )
}

export default App
