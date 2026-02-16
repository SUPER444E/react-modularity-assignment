
import HeaderTest from './components/HeaderTest'; // Use the new name from Step 1
import Footer from './components/Footer';
import { ContentA } from './components/ContentA';
import { ContentB } from './components/ContentB';

function App() {
  return (
    <div className="App">
      <HeaderTest />
      <ContentA />
      <ContentB />
      <Footer />
    </div>
  );
}


export default App;
