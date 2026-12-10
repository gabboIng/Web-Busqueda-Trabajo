function getCurrentYear() {
  return new Date().getFullYear()
}

function Footer(){
     return <footer className="site-footer">
      <small>&copy; {getCurrentYear()} DevJobs. Todos los derechos reservados.</small>
    </footer>
}

export default Footer