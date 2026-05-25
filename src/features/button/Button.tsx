import { useNavigate } from 'react-router-dom';
import { ComButton } from '~/shared/ui';

export const Button = () => {
  const handleClick = () => {
    alert('clicked button');
  };
  return (
    <section className="flex flex-col gap-[10px] p-5 pl-[5%]">
      <h3 className="mb-5">Button Component</h3>
      <ComButton onClick={handleClick} className="w-[130px]" label="Primary" variant="primary" />
      <ComButton onClick={handleClick} className="w-[130px]" label="Info" variant="info" />
      <ComButton
        onClick={handleClick}
        className="w-[130px]"
        label="Disabled"
        variant="info"
        disabled
      />
      <ComButton onClick={handleClick} className="w-[130px]" label="Outline" variant="outline" />
      <ComButton onClick={handleClick} className="w-[130px]" label="Ghost" variant="ghost" />
    </section>
  );
};
