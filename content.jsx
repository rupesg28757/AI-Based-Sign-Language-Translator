<div id="webcrumbs"> 
        	<div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
	  {/* Header */}
	  <header className="sticky top-0 bg-white dark:bg-gray-800 shadow-md z-50">
	    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
	      <div className="flex items-center">
	        <span className="material-symbols-outlined text-primary-500 text-3xl mr-2">sign_language</span>
	        <h1 className="text-xl font-bold">AI Sign Translator</h1>
	      </div>
	      <nav   className="hidden md:flex space-x-6">
	        <a  href="#how-it-works" className="hover:text-primary-600 transition-colors">How It Works</a>
	        <a href="#demo" className="hover:text-primary-600 transition-colors">Live Demo</a>
	        <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
	        <a href="#team" className="hover:text-primary-600 transition-colors">Team</a>
	        <a href="#tech" className="hover:text-primary-600 transition-colors">Tech Stack</a>
	      </nav>
	      <details className="md:hidden relative">
	        <summary className="list-none flex items-center">
	          <span className="material-symbols-outlined text-2xl cursor-pointer p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">menu</span>
	        </summary>
	        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-10">
	          <a href="#how-it-works" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">How It Works</a>
	          <a href="#demo" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Live Demo</a>
	          <a href="#features" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Features</a>
	          <a href="#team" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Team</a>
	          <a href="#tech" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Tech Stack</a>
	        </div>
	      </details>
	    </div>
	  </header>
	
	  {/* Hero Section */}
	  <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-900">
	    <div className="container mx-auto flex flex-col md:flex-row items-center">
	      <div className="md:w-1/2 mb-10 md:mb-0">
	        <h1  className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
	          AI-Powered Sign Language Translator
	        </h1>
	        <p className="text-xl md:text-2xl mb-8 text-gray-700 dark:text-gray-300">
	          Bridging the Silence – AI Sign Language Translator
	        </p>
	        <div className="flex flex-wrap gap-4">
	          <button className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-full transition-all transform hover:scale-105 hover:shadow-lg flex items-center">
	            <span className="material-symbols-outlined mr-2">play_arrow</span>
	            Try Live Demo
	          </button>
	          <button  className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-bold py-3 px-6 rounded-full border border-gray-300 dark:border-gray-600 transition-all transform hover:scale-105 hover:shadow-lg flex items-center">
	            <i className="fa-brands fa-github mr-2"></i>
	            View on GitHub
	          </button>
	        </div>
	      </div>
	      <div className="md:w-1/2 flex justify-center">
	        <div   className="relative w-full max-w-md">
	          <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-200 dark:bg-primary-800 rounded-full opacity-70 z-0"></div>
	          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-300 dark:bg-primary-700 rounded-full opacity-70 z-0"></div>
	          <img 
	            src="https://images.unsplash.com/photo-1640550444366-b94e5752c479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHxzaWduJTIwbGFuZ3VhZ2V8ZW58MHx8fHwxNzU4MzU2NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
	            alt="Sign language illustration" 
	            keywords="sign language, AI, translation, gestures, communication"
	            className="rounded-xl shadow-2xl z-10 relative transform transition-all hover:scale-105 duration-500"
	          />
	        </div>
	      </div>
	    </div>
	  </section>
	
	  {/* How It Works */}
	  <section id="how-it-works" className="py-16 px-4 bg-white dark:bg-gray-800">
	    <div className="container mx-auto">
	      
	      
	      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
	        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="bg-primary-100 dark:bg-primary-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
	            <span className="material-symbols-outlined text-3xl text-primary-600 dark:text-primary-300">sign_language</span>
	          </div>
	          <h3  className="text-xl font-bold mb-3 text-center">Gesture to Text/Speech</h3>
	          <p className="text-gray-600 dark:text-gray-300 text-center">
	            AI detects hand gestures in real-time and converts them into text and speech output.
	          </p>
	        </div>
	
	        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="bg-primary-100 dark:bg-primary-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
	            <span className="material-symbols-outlined text-3xl text-primary-600 dark:text-primary-300">chat</span>
	          </div>
	          <h3  className="text-xl font-bold mb-3 text-center">Text/Speech to Sign</h3>
	          <p className="text-gray-600 dark:text-gray-300 text-center">
	            Enter text or speak, and the system displays animated sign language gestures.
	          </p>
	        </div>
	
	        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="bg-primary-100 dark:bg-primary-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
	            <span className="material-symbols-outlined text-3xl text-primary-600 dark:text-primary-300">translate</span>
	          </div>
	          <h3 className="text-xl font-bold mb-3 text-center">Multilingual Translation</h3>
	          <p className="text-gray-600 dark:text-gray-300 text-center">
	            Translate between multiple sign languages and spoken languages seamlessly.
	          </p>
	        </div>
	
	        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="bg-primary-100 dark:bg-primary-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
	            <span  className="material-symbols-outlined text-3xl text-primary-600 dark:text-primary-300">psychology</span>
	          </div>
	          <h3 className="text-xl font-bold mb-3 text-center">Context Awareness</h3>
	          <p className="text-gray-600 dark:text-gray-300 text-center">
	            AI understands context to improve translation accuracy and natural communication.
	          </p>
	        </div>
	      </div>
	      
	      <div className="mt-16 flex justify-center">
	        <div className="w-full max-w-4xl bg-gray-50 dark:bg-gray-700 p-8 rounded-2xl shadow-lg">
	          <div className="flex flex-col md:flex-row justify-between items-center">
	            <div className="flex-1 mb-6 md:mb-0 md:mr-8">
	              <h3 className="text-2xl font-bold mb-4">Seamless Translation Process</h3>
	              <p className="text-gray-600 dark:text-gray-300 mb-4">
	                Our AI uses advanced computer vision and neural networks to recognize signs with high accuracy, translating them in real-time to text and speech.
	              </p>
	              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
	                <div className="flex items-center mb-2">
	                  <span className="material-symbols-outlined text-primary-500 mr-2">equalizer</span>
	                  <p className="font-medium">98% accuracy for common signs</p>
	                </div>
	                <div className="flex items-center">
	                  <span className="material-symbols-outlined text-primary-500 mr-2">bolt</span>
	                  <p className="font-medium">Less than 50ms processing time</p>
	                </div>
	              </div>
	            </div>
	            <div className="flex-1">
	              <img 
	                src="https://images.unsplash.com/photo-1677827366481-5529ea6b87cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHxhaSUyMHRyYW5zbGF0aW9ufGVufDB8fHx8MTc1ODM1NjU2NHww&ixlib=rb-4.1.0&q=80&w=1080" 
	                alt="AI Translation Process" 
	                keywords="AI translation, gesture recognition, machine learning, neural networks"
	                className="rounded-xl shadow-md transform transition-all hover:scale-105 duration-500"
	              />
	            </div>
	          </div>
	        </div>
	      </div>
	    </div>
	  </section>
	<h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How It Works</h2>
	
	  {/* Live Demo */}
	  <section id="demo" className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
	    <div className="container mx-auto">
	      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Live Demo</h2>
	      
	      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
	        <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
	          <div className="relative aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg mb-6 overflow-hidden">
	            <div className="absolute inset-0 flex flex-col items-center justify-center">
	              <span className="material-symbols-outlined text-6xl text-gray-400 dark:text-gray-500 mb-4">videocam_off</span>
	              <p className="text-xl font-medium text-gray-500 dark:text-gray-400">Webcam Preview</p>
	              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Allow camera access to start</p>
	            </div>
	          </div>
	          
	          <div className="flex justify-center mb-6">
	            <button className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 hover:shadow-lg flex items-center">
	              <span className="material-symbols-outlined mr-2">videocam</span>
	              Start Detection
	            </button>
	          </div>
	          
	          <div className="grid grid-cols-2 gap-4">
	            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
	              <h4 className="font-bold mb-2 flex items-center">
	                <span className="material-symbols-outlined mr-2 text-primary-500">sign_language</span>
	                Detected Sign
	              </h4>
	              <div className="bg-white dark:bg-gray-600 h-20 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-300">
	                No sign detected yet
	              </div>
	            </div>
	            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
	              <h4 className="font-bold mb-2 flex items-center">
	                <span className="material-symbols-outlined mr-2 text-primary-500">speaker</span>
	                Audio Output
	              </h4>
	              <div className="bg-white dark:bg-gray-600 h-20 rounded-lg flex items-center justify-center">
	                <button className="text-gray-400 dark:text-gray-300 flex items-center" disabled>
	                  <span className="material-symbols-outlined mr-1">volume_off</span>
	                  No audio available
	                </button>
	              </div>
	            </div>
	          </div>
	        </div>
	        
	        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
	          <h3 className="text-xl font-bold mb-6">Text to Sign Translation</h3>
	          
	          <div className="mb-6">
	            <label htmlFor="text-input" className="block mb-2 font-medium">Enter text to translate to sign language:</label>
	            <textarea 
	              id="text-input"
	              placeholder="Type your message here..."
	              className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 resize-none"
	            ></textarea>
	          </div>
	          
	          <div  className="flex justify-between mb-6">
	            <button className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-4 rounded-lg transition-all transform hover:scale-105 hover:shadow-lg flex items-center">
	              <span className="material-symbols-outlined mr-1">translate</span>
	              Translate
	            </button>
	            
	            <details className="relative">
	              <summary className="list-none bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 py-2 px-4 rounded-lg flex items-center cursor-pointer">
	                <span  className="material-symbols-outlined mr-1">language</span>
	                Language
	                <span  className="material-symbols-outlined ml-1">arrow_drop_down</span>
	              </summary>
	              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-10">
	                <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">American Sign Language</a>
	                <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">British Sign Language</a>
	                <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Indian Sign Language</a>
	              </div>
	            </details>
	          </div>
	          
	          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
	            <h4  className="font-bold mb-4">Sign Animation Output</h4>
	            <div className="aspect-square bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
	              <div className="text-center text-gray-500 dark:text-gray-400">
	                <span className="material-symbols-outlined text-4xl mb-2">animation</span>
	                <p>Animation will appear here</p>
	              </div>
	            </div>
	          </div>
	        </div>
	      </div>
	    </div>
	  </section>
	
	  {/* Features Section */}
	  <section id="features" className="py-16 px-4 bg-white dark:bg-gray-800">
	    <div className="container mx-auto">
	      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Key Features</h2>
	      
	      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
	        <div className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span className="material-symbols-outlined text-primary-600 dark:text-primary-300">landscape</span>
	            </div>
	            <h3 className="text-xl font-bold">Real-Time Gesture Detection</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Powered by MediaPipe and CNN, our system detects and interprets hand gestures with high accuracy in real-time.
	          </p>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span  className="material-symbols-outlined text-primary-600 dark:text-primary-300">swap_horiz</span>
	            </div>
	            <h3 className="text-xl font-bold">Bidirectional Translation</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Seamlessly translate from sign language to text/speech and from text/speech back to animated sign language.
	          </p>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span className="material-symbols-outlined text-primary-600 dark:text-primary-300">language</span>
	            </div>
	            <h3 className="text-xl font-bold">Multilingual Support</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Integrated with Google Translate API to support multiple spoken languages and various sign language dialects.
	          </p>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span className="material-symbols-outlined text-primary-600 dark:text-primary-300">psychology</span>
	            </div>
	            <h3 className="text-xl font-bold">Context-Aware Responses</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Leveraging GPT-4 mini or similar LLMs to understand context and provide more accurate and natural translations.
	          </p>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span className="material-symbols-outlined text-primary-600 dark:text-primary-300">accessibility_new</span>
	            </div>
	            <h3 className="text-xl font-bold">Accessibility Mode</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Enhanced user experience with large text options and audio feedback for users with varying abilities.
	          </p>
	        </div>
	        
	        <div  className="bg-white dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
	          <div className="flex items-start mb-4">
	            <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-full mr-4">
	              <span className="material-symbols-outlined text-primary-600 dark:text-primary-300">sports_esports</span>
	            </div>
	            <h3 className="text-xl font-bold">Gamified Demo Mode</h3>
	          </div>
	          <p className="text-gray-600 dark:text-gray-300">
	            Learn sign language through interactive games and challenges, making the learning process fun and engaging.
	          </p>
	        </div>
	      </div>
	    </div>
	  </section>
	  
	  {/* Team Section */}
	  <section id="team" className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
	    <div className="container mx-auto">
	      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Meet Our Team</h2>
	      
	      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
	        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
	            <img 
	              src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5" 
	              alt="Team Member" 
	              keywords="team lead, AI developer, machine learning expert"
	              className="w-full h-full object-cover"
	            />
	            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
	              <h3 className="text-xl font-bold text-white">Alex Johnson</h3>
	              <p className="text-primary-200">Project Lead</p>
	            </div>
	          </div>
	          <div className="p-6">
	            <p className="text-gray-600 dark:text-gray-300 mb-4">
	              Machine learning expert with 8+ years of experience in computer vision and AI applications.
	            </p>
	            <div className="flex space-x-3">
	              <a href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
	                <i  className="fa-brands fa-linkedin text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
	                <i className="fa-brands fa-github text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-blue-400 dark:text-gray-400 dark:hover:text-blue-300">
	                <i className="fa-brands fa-twitter text-xl"></i>
	              </a>
	            </div>
	          </div>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
	            <img 
	              src="https://images.unsplash.com/photo-1580489944761-15a19d654956" 
	              alt="Team Member" 
	              keywords="AI researcher, neural networks, data scientist"
	              className="w-full h-full object-cover"
	            />
	            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
	              <h3 className="text-xl font-bold text-white">Sarah Kim</h3>
	              <p   className="text-primary-200">AI Research Lead</p>
	            </div>
	          </div>
	          <div className="p-6">
	            <p className="text-gray-600 dark:text-gray-300 mb-4">
	              PhD in Computer Science specializing in neural networks and gesture recognition systems.
	            </p>
	            <div className="flex space-x-3">
	              <a href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
	                <i className="fa-brands fa-linkedin text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
	                <i className="fa-brands fa-github text-xl"></i>
	              </a>
	            </div>
	          </div>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
	            <img 
	              src="https://images.unsplash.com/photo-1531384441138-2736e62e0919" 
	              alt="Team Member" 
	              keywords="frontend developer, UI designer, UX specialist"
	              className="w-full h-full object-cover"
	            />
	            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
	              <h3 className="text-xl font-bold text-white">Michael Chen</h3>
	              <p className="text-primary-200">Frontend Developer</p>
	            </div>
	          </div>
	          <div className="p-6">
	            <p className="text-gray-600 dark:text-gray-300 mb-4">
	              React specialist with a passion for creating accessible and intuitive user interfaces.
	            </p>
	            <div className="flex space-x-3">
	              <a href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
	                <i className="fa-brands fa-linkedin text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
	                <i className="fa-brands fa-github text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400">
	                <i className="fa-brands fa-dribbble text-xl"></i>
	              </a>
	            </div>
	          </div>
	        </div>
	        
	        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
	          <div className="h-48 bg-gray-200 dark:bg-gray-700 relative">
	            <img 
	              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e" 
	              alt="Team Member" 
	              keywords="backend developer, Python expert, API specialist"
	              className="w-full h-full object-cover"
	            />
	            <div  className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
	              <h3 className="text-xl font-bold text-white">Emily Rodriguez</h3>
	              <p className="text-primary-200">Backend Engineer</p>
	            </div>
	          </div>
	          <div className="p-6">
	            <p className="text-gray-600 dark:text-gray-300 mb-4">
	              Python expert specializing in FastAPI and machine learning model deployment.
	            </p>
	            <div className="flex space-x-3">
	              <a href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
	                <i className="fa-brands fa-linkedin text-xl"></i>
	              </a>
	              <a href="#" className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
	                <i className="fa-brands fa-github text-xl"></i>
	              </a>
	            </div>
	          </div>
	        </div>
	      </div>
	    </div>
	  </section>
	  
	  {/* Tech Stack */}
	  <section id="tech" className="py-16 px-4 bg-white dark:bg-gray-800">
	    <div className="container mx-auto">
	      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Technology Stack</h2>
	      
	      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
	        <div className="flex flex-col items-center">
	          <div className="bg-blue-50 dark:bg-blue-900/20 w-20 h-20 rounded-full flex items-center justify-center mb-4 hover:shadow-lg transition-all transform hover:scale-110">
	            </div></div></div></div></section></div> 
        </div>