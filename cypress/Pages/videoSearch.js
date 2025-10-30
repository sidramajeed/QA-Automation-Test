// cypress/pages/VideoSearch.js


class videoSearch {
  elements = {
    searchInput: () => cy.get('[name="search_query"]'), 
    searchButton: () => cy.get('button#search-icon-legacy'),
    videoResults: () => cy.get('ytd-video-renderer, .video-result'), 
    videoPlayer: () => cy.get('video'),
    videoTitle: () => cy.get('h1.title, .video-title'), 

  };

// Search for a keyword(QAautomation) and submit
  searchKeyword(searchKeyword) { 
    cy.viewport(1920, 1080)
    cy.visit('https://www.youtube.com/?hl=en');
    this.elements.searchInput().type(`${searchKeyword}{enter}`);
  }

  clickFirstResult() {
    cy.get('ytd-video-renderer', { timeout: 10000 })
      .first()
      .find('a#thumbnail')
      .click();
  }

  verifyVideoPlaying() {
    cy.get('video', { timeout: 15000 }).should('exist');
    cy.wait(4000); // wait for video to start playing

    cy.get('video').then(($video) => {
      const video = $video[0];
      const startTime = video.currentTime;

      // Wait and check if currentTime increases
      cy.wait(3000).then(() => {
        expect(video.currentTime).to.be.greaterThan(startTime);
      });
    });

      const screenshotName = 'youtube-video-playing';
      cy.screenshot(screenshotName, { capture: 'viewport' });

  }

  pauseVideo() {
    cy.get('video').then(($video) => {
      const video = $video[0];
      video.pause();
    });
  }

  verifyVideoPaused() {
    cy.get('video').then(($video) => {
      const video = $video[0];
      expect(video.paused).to.be.true;
    });
  }

  skipVideo() {
    // Capture current playback time
    cy.get('video').then(($video) => {
      const video = $video[0];
      const initialTime = video.currentTime;

      // Seek (skip) forward by 20 seconds
      video.currentTime = initialTime + 10;

      // Wait a bit to allow the change to take effect
      cy.wait(2000);

      // Verify the video time has advanced
      expect(video.currentTime).to.be.greaterThan(initialTime);
    });
  }
}

export default new videoSearch();




