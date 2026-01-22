
function Footer() {
    return (
      <footer className="border-t border-gray-800 mt-10">
        <div className="max-w-6xl mx-auto px-4 py-4">      
             <p className="text-center text-sm text-gray-500">
              © {new Date().getFullYear()} Ecommerce website by Yassine Ch
             </p>
          </div>
      </footer>
    )
}

export default Footer