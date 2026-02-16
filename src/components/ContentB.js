
import { Button, Label } from './SharedComponents';

export const ContentB = () => {
  return (
    <div>
      <h2>Content B</h2>
      <p>This section uses a label and a button from our shared library.</p>
      
      <div>
        <Label />
        <span>Status: Active</span>
      </div>

      <Button />
    </div>
  );
};