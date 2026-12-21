export interface WeddingPersonDetails {
  displayName: string;
  formalTitlePrefix: string;
  formalUpperName: string;
  relationLabel?: string;
  motherName: string;
  fatherName: string;
  paternalLineage: string;
  maternalLineage: string;
}

export interface CelebrationDoorEvent {
  id: string;
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  venueDisplay: string;
  sceneImage: string;
  altText: string;
  /** Slight vertical centering tweak per painted scene */
  textOffsetTopPct?: number;
}

export interface SouthWeddingConfig {
  meta: {
    pageTitle: string;
    pageDescription: string;
  };
  cover: {
    topLeadLine: string;
    brideCoverName: string;
    groomCoverName: string;
    connectorSymbol: string;
    inviteLine: string;
    datesLineTop: string;
    datesLineBottom: string;
    venueLabel: string;
    venueValue: string;
    pillarsTagline: string;
    closingLine: string;
    ctaLabel: string;
    posterBackgroundImage: string;
  };
  hero: {
    brideName: string;
    connectorWord: string;
    groomName: string;
    scrollCueText: string;
    mountainsImage: string;
    gopuramCutoutImage: string;
    colonnadeCoupleImage: string;
  };
  blessings: {
    invitationLine: string;
    bride: WeddingPersonDetails;
    groom: WeddingPersonDetails;
    bananaLeafLeftImage: string;
    bananaLeafRightImage: string;
    peacockBridgeImage: string;
  };
  celebrations: {
    heading: string;
    subheadingPrimary: string;
    subheadingSecondary: string;
    frameImage: string;
    doorLeafLeftImage: string;
    doorLeafRightImage: string;
    portalRectPct: {
      left: number;
      top: number;
      width: number;
      height: number;
    };
    events: CelebrationDoorEvent[];
  };
  countdown: {
    targetIsoString: string;
    timezone: string;
    gathbandhanCutoutImage: string;
    heading: string;
    bodyParagraph: string;
    nalukettuCourtyardImage: string;
  };
  audio: {
    src: string;
    toggleAriaLabelPlay: string;
    toggleAriaLabelPause: string;
  };
}
