import BackgroundSlider from 'react-background-slider';
import constants from '../../constants';
import './styles/background-slider.css';

const images = constants.backgroundSliderImages;

export default function BackgroundSliderComponent() {
  return (
    <BackgroundSlider
      images={[
        images.espanolLaptop,
        images.espanolChalkBoard,
        images.espanolClassroom,
        images.espanolEarlyLearning,
      ]}
      duration={10}
      transition={1}
    />
  );
}
