import React from 'react';
import styles from '../styles/SusieStyles/CarouselOnePage.module.css'; // 共用样式文件

const CarouselTwoPage = () => {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.articleContainer}>
        <h1>Astrological Insights: Finding Balance Amidst Celestial Currents</h1>
        <img
          src="/carousel-two.jpg"
          alt="Astrology balance"
          className={styles.articleImage}
        />
        <p>
          As the cosmos continues its eternal dance, throughout May 2024 the energies will bring forth unique opportunities and challenges. Astrology allows us to gain great perspective on how best to surf these celestial waves so that we maximize personal growth.
        </p>

        <h2>Harmony of Venus and Jupiter</h2>
        <p>
          Venus and Jupiter ally gracefully and translated as positive influence in the field of relationships and personal development. It makes us open our hearts and enlarge them with the love, trust, and generosity that the Universe sends us. Do not be surprised if you start paying attention to artistic expressions or even feel an inflow of inspiration in this direction. Now is the time to enhance relationships and to bond with the dear ones.
        </p>

        <h2>The Boldness of Mars in Leo</h2>
        <p>
          With Mars in Leo, the drive and ambition within us are powered up to go after our desires and act powerfully. This will allow us to move forward with our passions and fight off whatever is in, or might be in, our way. Put this fiery energy into what serves to raise one's confidence and self-expression. Beware of turning this assertiveness into outright aggression or be too forceful or impatient in situations, especially with other people.
        </p>

        <h2>SATURN RETROGRADE: REVIEW AND REFLECT</h2>
        <p>
          Saturn's retrograde movement would make us reflect on our responsibilities and commitments. This is the period that rushes us into really taking a look at the structures and routines that have us reformed and that makes us solidify what is valid.
        </p>

        <h2>Intuitive Depth with Neptune in Pisces</h2>
        <p>
          Increase your intuition. Now, Neptune in Pisces opens us to spiritual understandings. Dreams, symbols, and synchronicities become one of the very compelling ways of direction during this time. In case you rely on what you hear and feel inside of you, it shall bring deep realization and emotional cure. It is a great time for spiritual practices and getting into the depths of the subconscious mind.
        </p>
      </div>
    </div>
  );
};

export default CarouselTwoPage;
