import { SouthWeddingConfig } from './southWeddingData.types';

/**
 * Centralized Wedding Configuration — The South Indian Royal Wedding Template
 * Edit only this file to customize couple names, lineage details, cover poster copy,
 * celebration ceremonies, venues, target date/timezone, or background audio for any client.
 */
export const SOUTH_WEDDING_DATA: SouthWeddingConfig = {
  meta: {
    pageTitle: 'Drashti & Akash | Shubh Vivah Wedding Invitation',
    pageDescription:
      'Together with their families, Drashti & Akash invite you to celebrate their wedding on 28th & 29th August 2027.',
  },
  cover: {
    topLeadLine: 'TOGETHER WITH THEIR FAMILIES',
    brideCoverName: 'DRASHTI',
    groomCoverName: 'AKASH',
    connectorSymbol: '&',
    inviteLine: 'INVITE YOU TO CELEBRATE\nTHEIR WEDDING',
    datesLineTop: '28th & 29th',
    datesLineBottom: 'August',
    venueLabel: 'VENUE',
    venueValue: 'PUNE',
    pillarsTagline: 'CELEBRATION  •  TRADITION  •  TOGETHERNESS',
    closingLine: "WE CAN'T WAIT TO CELEBRATE WITH YOU!",
    ctaLabel: 'Tap to enter',
    posterBackgroundImage: '/images/south-cover-bg.webp',
  },
  hero: {
    brideName: 'Drashti',
    connectorWord: 'WEDS',
    groomName: 'Akash',
    scrollCueText: 'Keep scrolling',
    mountainsImage: '/images/south-mountains-backdrop.webp',
    gopuramCutoutImage: '/images/south-gopuram-cutout.webp',
    colonnadeCoupleImage: '/images/south-colonnade-couple-cutout.webp',
  },
  blessings: {
    invitationLine: 'Cordially invites you to grace the auspicious occasion of',
    bride: {
      displayName: 'Drashti',
      formalTitlePrefix: 'Chi. Sou.',
      formalUpperName: 'DRASHTI',
      motherName: 'Smt. Sunita Mahesh Sharma &',
      fatherName: 'Shri Mahesh Ramesh Sharma',
      paternalLineage: 'G/D/o. Late Smt. Shantaben & Shri Ramesh Sharma',
      maternalLineage: 'N/o. Smt. Pushpa & Late Shri Radheshyam Tiwari',
    },
    groom: {
      displayName: 'Akash',
      formalTitlePrefix: 'Chi.',
      formalUpperName: 'AKASH',
      relationLabel: 'Son of:',
      motherName: 'Smt. Ambika Pathak &',
      fatherName: 'Shri Rajmani Pathak',
      paternalLineage: 'G/S/o. Late Smt. Malti Pathak & Late Shri Shivnarayan Pathak',
      maternalLineage: 'N/o. Smt. Shanti Dubey & Shri Banshropan Dubey',
    },
    bananaLeafLeftImage: '/images/south-banana-leaf-left.webp',
    bananaLeafRightImage: '/images/south-banana-leaf-right.webp',
    peacockBridgeImage: '/images/south-peacock-bridge.webp',
  },
  celebrations: {
    heading: 'A Journey of Celebration',
    subheadingPrimary: 'Save the Dates',
    subheadingSecondary: "We Can’t Wait to Celebrate With You ♡",
    frameImage: '/images/south-door-gajalakshmi-frame.webp',
    doorLeafLeftImage: '/images/south-door-leaf-left.webp',
    doorLeafRightImage: '/images/south-door-leaf-right.webp',
    // Populated precisely from Gaja-Lakshmi inner portal geometry (updated automatically if needed)
    portalRectPct: {
      left: 23.43,
      top: 44.11,
      width: 53.27,
      height: 51.29,
    },
    events: [
      {
        id: 'sangeet-night',
        title: 'Sangeet\nNight',
        dateDisplay: '28th Aug. 27',
        timeDisplay: '7.00 PM onwards',
        venueDisplay: 'Shree Ram Lawns, Pune',
        sceneImage: '/images/south-event-sangeet.webp',
        altText: 'Sangeet Night outdoor lotus stage with glowing lights',
      },
      {
        id: 'haldi-mehendi',
        title: 'Haldi &\nMehendi',
        dateDisplay: '28th Aug. 27',
        timeDisplay: '11.00 AM onwards',
        venueDisplay: 'Shree Ram Lawns, Pune',
        sceneImage: '/images/south-event-haldi.webp',
        altText: 'Sunlit yellow marigold courtyard arranged for Haldi and Mehendi',
      },
      {
        id: 'ring-ceremony',
        title: 'Ring\nCeremony',
        dateDisplay: '28th Aug. 27',
        timeDisplay: '4.00 PM onwards',
        venueDisplay: 'Shree Ram Lawns, Pune',
        sceneImage: '/images/south-event-ring.webp',
        altText: 'Heritage white South Indian villa draped in marigold garlands for the Ring Ceremony',
      },
      {
        id: 'wedding',
        title: 'Wedding',
        dateDisplay: '29th Aug. 27',
        timeDisplay: '6 PM onwards',
        venueDisplay: 'Pune, Maharashtra',
        sceneImage: '/images/south-event-wedding.webp',
        altText: 'Floral South Indian wedding mandap courtyard adorned with brass lamps',
      },
      {
        id: 'reception',
        title: 'Reception',
        dateDisplay: '29th Aug. 27',
        timeDisplay: '9.00 PM onwards',
        venueDisplay: 'Shree Ram Lawns, Pune',
        sceneImage: '/images/south-event-reception.webp',
        altText: 'Opulent evening floral reception stage under golden spotlights',
      },
    ],
  },
  countdown: {
    targetIsoString: '2027-08-29T18:00:00+05:30',
    timezone: 'Asia/Kolkata',
    gathbandhanCutoutImage: '/images/south-gathbandhan-cutout.webp',
    heading: 'The countdown begins',
    bodyParagraph:
      'Every heartbeat brings us closer to the moment we say “I do.” We’d love for you to be part of our journey as the days tick by to our happily ever after.',
    nalukettuCourtyardImage: '/images/south-nalukettu-courtyard.webp',
  },
  audio: {
    src: '/audio/south-heritage-serenade.mp3',
    toggleAriaLabelPlay: 'Play ambient wedding music',
    toggleAriaLabelPause: 'Pause ambient wedding music',
  },
};
