import videoSearch from "../Pages/videoSearch";

// cypress/e2e/videoTest.cy.js
import SearchPage from '../Pages/videoSearch';

describe('Video Search and Playback Tests', () => {


  it('Should perform search and verify at least one result', () => {
    SearchPage.searchKeyword('QA automation');
    SearchPage.clickFirstResult()
    SearchPage.verifyVideoPlaying()
    SearchPage.pauseVideo()
    SearchPage.verifyVideoPaused()
    SearchPage.skipVideo()
  });


});
