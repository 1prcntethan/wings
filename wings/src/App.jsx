import React, { lazy, Suspense, useEffect } from "react";
import { useLocation, Navigate } from "react-router-dom";
import { HashRouter as HashRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { useAuth } from "./config/auth-context";
import { Loading } from "./components/loading"
import BackToTop from "./components/backtotop";
import TabBar from "./components/tabbar";
import { InstallSheet } from "./components/installguide";
import { UpdateToast } from "./components/updatetoast.jsx";
import { ExpiredSessionSaver } from "./components/sessionexpiry.jsx";
import { designPreviewRequested } from "./utilites/designpreview.js";

function guidePage(page) {
  return (
    <>
      {page}
      <BackToTop />
    </>
  );
}

function lazyNamed(importer, exportName) {
  return lazy(() =>
    importer().then((module) => ({ default: module[exportName] })),
  );
}

const LoginPage = lazyNamed(() => import("./pages/loginpage"), "LoginPage");
const CreateAccountPage = lazyNamed(() => import("./pages/createaccount"), "CreateAccountPage");
const ResetPasswordPage = lazyNamed(() => import("./pages/resetpassword"), "ResetPasswordPage");
const Dashboard = lazyNamed(() => import("./pages/dashboard"), "Dashboard");
const Settings = lazyNamed(() => import("./pages/settings"), "Settings");
const Homepage = lazyNamed(() => import("./pages/home"), "Homepage");
const Training = lazyNamed(() => import("./pages/training"), "Training");
const Tutorials = lazyNamed(() => import("./pages/tutorials"), "Tutorials");
const Terminology = lazyNamed(() => import("./pages/terminology"), "Terminology");
const Incomplete = lazyNamed(() => import("./pages/incomplete"), "Incomplete");
const NotFound = lazyNamed(() => import("./pages/notfound"), "NotFound");
const HowTo = lazyNamed(() => import("./pages/howto"), "HowTo");
const Install = lazyNamed(() => import("./pages/install"), "Install");
const About = lazyNamed(() => import("./pages/about"), "About");
const Disclaimer = lazyNamed(() => import("./pages/disclaimer"), "Disclaimer");
const WorkoutLog = lazyNamed(() => import("./pages/workoutlog"), "WorkoutLog");
const SkillTree = lazyNamed(() => import("./pages/skilltree"), "SkillTree");
const WorkoutSession = lazyNamed(() => import("./pages/workoutsession"), "WorkoutSession");
const Learn = lazyNamed(() => import("./pages/learn"), "Learn");
const AssistPu = lazyNamed(() => import("./pages/tutorials/assistpu"), "AssistPu");
const Pushup = lazyNamed(() => import("./pages/tutorials/pushup"), "Pushup");
const Dip = lazyNamed(() => import("./pages/tutorials/dip"), "Dip");
const ElbowLever = lazyNamed(() => import("./pages/tutorials/elbowlever"), "ElbowLever");
const PlancheLean = lazyNamed(() => import("./pages/tutorials/planchelean"), "PlancheLean");
const PseudoPU = lazyNamed(() => import("./pages/tutorials/pseudopu"), "PseudoPU");
const TuckPL = lazyNamed(() => import("./pages/tutorials/tuckpl"), "TuckPL");
const AdvTuckPL = lazyNamed(() => import("./pages/tutorials/advtuckpl"), "AdvTuckPL");
const TuckPLPU = lazyNamed(() => import("./pages/tutorials/tuckplpu"), "TuckPLPU");
const PikePU = lazyNamed(() => import("./pages/tutorials/pikepu"), "PikePU");
const CrowPose = lazyNamed(() => import("./pages/tutorials/crowpose"), "CrowPose");
const AssistedHS = lazyNamed(() => import("./pages/tutorials/assistedhs"), "AssistedHS");
const Handstand = lazyNamed(() => import("./pages/tutorials/handstand"), "Handstand");
const ElevatedPikePU = lazyNamed(() => import("./pages/tutorials/elevatedpikepu"), "ElevatedPikePU");
const BentArmStand = lazyNamed(() => import("./pages/tutorials/bentarmstand"), "BentArmStand");
const AssistedHSPU = lazyNamed(() => import("./pages/tutorials/assistedhspu"), "AssistedHSPU");
const HSPU = lazyNamed(() => import("./pages/tutorials/hspu"), "HSPU");
const AssistedInvRow = lazyNamed(() => import("./pages/tutorials/assistedinvrow"), "AssistedInvRow");
const InvertedRow = lazyNamed(() => import("./pages/tutorials/invertedrow"), "InvertedRow");
const TuckFL = lazyNamed(() => import("./pages/tutorials/tuckfl"), "TuckFL");
const TuckFLRow = lazyNamed(() => import("./pages/tutorials/tuckflrow"), "TuckFLRow");
const PikeFL = lazyNamed(() => import("./pages/tutorials/pikefl"), "PikeFL");
const PikeFLRow = lazyNamed(() => import("./pages/tutorials/pikeflrow"), "PikeFLRow");
const AdvTuckFL = lazyNamed(() => import("./pages/tutorials/advtuckfl"), "AdvTuckFL");
const Pullup = lazyNamed(() => import("./pages/tutorials/pullup"), "Pullup");
const SuperAdvTuckFL = lazyNamed(() => import("./pages/tutorials/superadvtuckfl"), "SuperAdvTuckFL");
const AdvTuckFLRow = lazyNamed(() => import("./pages/tutorials/advtuckflrow"), "AdvTuckFLRow");
const StraddleFL = lazyNamed(() => import("./pages/tutorials/straddlefl"), "StraddleFL");
const Deadhang = lazyNamed(() => import("./pages/tutorials/deadhang"), "Deadhang");
const ActiveHang = lazyNamed(() => import("./pages/tutorials/activehang"), "ActiveHang");
const AssistPullup = lazyNamed(() => import("./pages/tutorials/assistedpullup"), "AssistPullup");
const BeginnerGuide = lazyNamed(() => import("./pages/guides/beginnerguide"), "BeginnerGuide");
const ChestPullup = lazyNamed(() => import("./pages/tutorials/chestpullup"), "ChestPullup");
const WaistPullup = lazyNamed(() => import("./pages/tutorials/waistpullup"), "WaistPullup");
const StraddleFLRow = lazyNamed(() => import("./pages/tutorials/straddleflrow"), "StraddleFLRow");
const HalflayFL = lazyNamed(() => import("./pages/tutorials/halflayfl"), "HalflayFL");
const FrontLever = lazyNamed(() => import("./pages/tutorials/frontlever"), "FrontLever");
const MuscleUp = lazyNamed(() => import("./pages/tutorials/muscleup"), "MuscleUp");
const ProgOverload = lazyNamed(() => import("./pages/guides/progoverload"), "ProgOverload");
const PushRmp = lazyNamed(() => import("./pages/guides/pushroadmap"), "PushRmp");
const HandstandGuide = lazyNamed(() => import("./pages/guides/handstandguide"), "HandstandGuide");
const AdvTuckPLPU = lazyNamed(() => import("./pages/tutorials/advtuckplpu"), "AdvTuckPLPU");
const SuperAdvTuckPL = lazyNamed(() => import("./pages/tutorials/superadvtuckpl"), "SuperAdvTuckPL");
const StraddlePL = lazyNamed(() => import("./pages/tutorials/straddlepl"), "StraddlePL");
const StraddlePLPU = lazyNamed(() => import("./pages/tutorials/straddleplpu"), "StraddlePLPU");
const HalfLayPL = lazyNamed(() => import("./pages/tutorials/halflaypl"), "HalfLayPL");
const FullPL = lazyNamed(() => import("./pages/tutorials/fullpl"), "FullPL");
const FullPLPU = lazyNamed(() => import("./pages/tutorials/fullplpu"), "FullPLPU");
const OAPL = lazyNamed(() => import("./pages/tutorials/oapl"), "OAPL");
const Maltese = lazyNamed(() => import("./pages/tutorials/maltese"), "Maltese");
const Situp = lazyNamed(() => import("./pages/tutorials/situp"), "Situp");
const HollowBody = lazyNamed(() => import("./pages/tutorials/hollowbody"), "HollowBody");
const LsitComp = lazyNamed(() => import("./pages/tutorials/lsitcomp"), "LsitComp");
const Lsit = lazyNamed(() => import("./pages/tutorials/lsit"), "Lsit");
const DragonFlag = lazyNamed(() => import("./pages/tutorials/dragonflag"), "DragonFlag");
const ScapulaPullup = lazyNamed(() => import("./pages/tutorials/scapulapullup"), "ScapulaPullup");
const NinetyDegHold = lazyNamed(() => import("./pages/tutorials/ninetydeghold"), "NinetyDegHold");
const Squat = lazyNamed(() => import("./pages/tutorials/squat"), "Squat");
const SplitSquat = lazyNamed(() => import("./pages/tutorials/splitsquat"), "SplitSquat");
const AssistedPistolSquat = lazyNamed(() => import("./pages/tutorials/assistedpistolsquat"), "AssistedPistolSquat");
const BulgarianSplitSquat = lazyNamed(() => import("./pages/tutorials/bulgariansplitsquat"), "BulgarianSplitSquat");
const ReverseNordic = lazyNamed(() => import("./pages/tutorials/reversenordic"), "ReverseNordic");
const NordicCurl = lazyNamed(() => import("./pages/tutorials/nordiccurl"), "NordicCurl");
const SissySquat = lazyNamed(() => import("./pages/tutorials/sissysquat"), "SissySquat");
const PistolSquat = lazyNamed(() => import("./pages/tutorials/pistolsquat"), "PistolSquat");
const ShrimpSquat = lazyNamed(() => import("./pages/tutorials/shrimpsquat"), "ShrimpSquat");
const DragonPistolSquat = lazyNamed(() => import("./pages/tutorials/dragonpistolsquat"), "DragonPistolSquat");
const PullRmp = lazyNamed(() => import("./pages/guides/pullroadmap"), "PullRmp");
const LegsRmp = lazyNamed(() => import("./pages/guides/legsroadmap"), "LegsRmp");
const BentArmPress = lazyNamed(() => import("./pages/tutorials/bentarmpress"), "BentArmPress");
const StraightArmPress = lazyNamed(() => import("./pages/tutorials/straightarmpress"), "StraightArmPress");
const DeepHSPU = lazyNamed(() => import("./pages/tutorials/deephspu"), "DeepHSPU");
const NinetyDegPU = lazyNamed(() => import("./pages/tutorials/ninetydegpu"), "NinetyDegPU");
const AssistedOAHS = lazyNamed(() => import("./pages/tutorials/assistedoahs"), "AssistedOAHS");
const OAHS = lazyNamed(() => import("./pages/tutorials/oahs"), "OAHS");
const OAFlag = lazyNamed(() => import("./pages/tutorials/oaflag"), "OAFlag");
const CoreStrengthening = lazyNamed(() => import("./pages/guides/corestrengthening"), "CoreStrengthening");
const VSit = lazyNamed(() => import("./pages/tutorials/vsit"), "VSit");
const ISit = lazyNamed(() => import("./pages/tutorials/isit"), "ISit");
const Manna = lazyNamed(() => import("./pages/tutorials/manna"), "Manna");
const HumanFlag = lazyNamed(() => import("./pages/tutorials/humanflag"), "HumanFlag");
const IronCross = lazyNamed(() => import("./pages/tutorials/ironcross"), "IronCross");
const Victorian = lazyNamed(() => import("./pages/tutorials/victorian"), "Victorian");
const BulkingVsCutting = lazyNamed(() => import("./pages/guides/bulkingvscutting"), "BulkingVsCutting");
const SettingRealisticGoals = lazyNamed(() => import("./pages/guides/settingrealisticgoals"), "SettingRealisticGoals");
const TrainingLegs = lazyNamed(() => import("./pages/guides/traininglegs"), "TrainingLegs");
const BeginnerWorkout = lazyNamed(() => import("./pages/guides/beginnerworkout"), "BeginnerWorkout");
const FrontLeverGuide = lazyNamed(() => import("./pages/guides/frontleverguide"), "FrontLeverGuide");
const IntermediateWorkout = lazyNamed(() => import("./pages/guides/intermediateworkout"), "IntermediateWorkout");
const GymVsCalisthenics = lazyNamed(() => import("./pages/guides/gymvscalisthenics"), "GymVsCalisthenics");
const FullBodyVsSplit = lazyNamed(() => import("./pages/guides/fullbodyvssplit"), "FullBodyVsSplit");
const RestAndRecovery = lazyNamed(() => import("./pages/guides/restandrecovery"), "RestAndRecovery");
const GeneralNutrition = lazyNamed(() => import("./pages/guides/generalnutrition"), "GeneralNutrition");
const ConditioningActivation = lazyNamed(() => import("./pages/guides/conditioningactivation"), "ConditioningActivation");
const PlancheGuide = lazyNamed(() => import("./pages/guides/plancheguide"), "PlancheGuide");
const BreakingPlateaus = lazyNamed(() => import("./pages/guides/breakingplateaus"), "BreakingPlateaus");
const CreatorNote = lazyNamed(() => import("./pages/guides/creatornote"), "CreatorNote");
const BackLever = lazyNamed(() => import("./pages/tutorials/backlever"), "BackLever");
const FullFLRow = lazyNamed(() => import("./pages/tutorials/fullflrow"), "FullFLRow");
const FLTouch = lazyNamed(() => import("./pages/tutorials/fltouch"), "FLTouch");
const ArcherPullup = lazyNamed(() => import("./pages/tutorials/archerpullup"), "ArcherPullup");
const CleanMuscleUp = lazyNamed(() => import("./pages/tutorials/cleanmuscleup"), "CleanMuscleUp");
const AssistedOAC = lazyNamed(() => import("./pages/tutorials/assistedoac"), "AssistedOAC");
const AssistedOAP = lazyNamed(() => import("./pages/tutorials/assistedoap"), "AssistedOAP");
const OACOAP = lazyNamed(() => import("./pages/tutorials/oacoap"), "OACOAP");
const WeightedPullups = lazyNamed(() => import("./pages/tutorials/weightedpullups"), "WeightedPullups");
const Squad = lazyNamed(() => import("./pages/squad"), "Squad");
const SquadJoin = lazyNamed(() => import("./pages/squadjoin"), "SquadJoin");
const SquadSettings = lazyNamed(() => import("./pages/squadsettings"), "SquadSettings");


function ScrollToTop({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return <>{children}</>;
}

function App() {
  const { currentUser, loading, dbReady } = useAuth();
  const pending = loading || !dbReady;
  const preview = designPreviewRequested();

  useEffect(() => {
    try {
      sessionStorage.removeItem("wings-chunk-reload");
    } catch {
      // A later failed chunk can still reload once.
    }
  }, []);

  function signedIn(element) {
    if (pending && !preview) return <Loading />;
    if (currentUser || preview) return element;
    return <Navigate to="/login" />;
  }

  function guestOnly(element) {
    if (pending) return <Loading />;
    if (currentUser) return <Navigate to="/dashboard" />;
    return element;
  }

  return (
      <HashRouter>
        <ScrollToTop>
          <InstallSheet />
          <UpdateToast />
          <ExpiredSessionSaver key={`expiry-${currentUser?.uid}`} />
          <Suspense key={currentUser?.uid} fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/training" element={<Training />} />
            <Route path="/tutorials" element={<Tutorials />} />
            <Route path="/terminology" element={<Terminology />} />
            <Route path="/skilltree" element={<SkillTree />} />
            <Route path="/skillvis" element={<Navigate to="/tutorials/incomplete" replace />} />
            <Route path="/howtouseguide" element={<HowTo />} />
            <Route path="/install" element={<Install />} />
            <Route path="/about" element={<About />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/workoutlog" element={signedIn(<WorkoutLog />)} />
            <Route path="/workoutlog/session" element={signedIn(<WorkoutSession />)} />
            <Route path="/tutorials/incomplete" element={<Incomplete />} />

            <Route path="/login" element={guestOnly(<LoginPage />)} />
            <Route path="/createaccount" element={guestOnly(<CreateAccountPage />)} />
            <Route path="/dashboard" element={signedIn(<Dashboard />)} />
            <Route path="/squad" element={signedIn(<Squad />)} />
            <Route path="/squad/join/:code" element={<SquadJoin />} />
            <Route path="/squad/settings" element={signedIn(<SquadSettings />)} />
            <Route
              path="/settings"
              element={
                preview
                  ? <Settings />
                  : pending
                    ? <Loading />
                    : currentUser
                      ? <Settings />
                      : <Navigate to="/" />
              }
            />
            <Route path="/resetpassword" element={guestOnly(<ResetPasswordPage />)} />

            <Route path="/training/beginnerguide" element={guidePage(<BeginnerGuide />)} />
            <Route path="/training/progoverload" element={guidePage(<ProgOverload />)} />
            <Route path="/training/pushrmp" element={guidePage(<PushRmp />)} />
            <Route
              path="/training/handstandguide"
              element={guidePage(<HandstandGuide />)}
            />
            <Route path="/training/pullrmp" element={guidePage(<PullRmp />)} />
            <Route path="/training/legsrmp" element={guidePage(<LegsRmp />)} />
            <Route path="/tutorials/bentarmpress" element={<BentArmPress />} />
            <Route path="/tutorials/straightarmpress" element={<StraightArmPress />} />
            <Route path="/tutorials/deephspu" element={<DeepHSPU />} />
            <Route path="/tutorials/ninetydegpu" element={<NinetyDegPU />} />
            <Route path="/tutorials/assistedoahs" element={<AssistedOAHS />} />
            <Route path="/tutorials/oahs" element={<OAHS />} />
            <Route path="/tutorials/oaflag" element={<OAFlag />} />
            <Route path="/training/corestrengthening" element={guidePage(<CoreStrengthening />)} />
            <Route path="/tutorials/vsit" element={<VSit />} />
            <Route path="/tutorials/isit" element={<ISit />} />
            <Route path="/tutorials/manna" element={<Manna />} />
            <Route path="/tutorials/humanflag" element={<HumanFlag />} />
            <Route path="/tutorials/butterfly" element={<Navigate to="/tutorials/ironcross" replace />} />
            <Route path="/tutorials/ironcross" element={<IronCross />} />
            <Route path="/tutorials/victorian" element={<Victorian />} />
            <Route path="/training/bulkingvscutting" element={guidePage(<BulkingVsCutting />)} />
            <Route path="/training/settingrealisticgoals" element={guidePage(<SettingRealisticGoals />)} />
            <Route path="/training/traininglegs" element={guidePage(<TrainingLegs />)} />
            <Route path="/training/beginnerworkout" element={guidePage(<BeginnerWorkout />)} />
            <Route path="/training/intermediateworkout" element={guidePage(<IntermediateWorkout />)} />
            <Route path="/training/frontleverguide" element={guidePage(<FrontLeverGuide />)} />
            <Route path="/training/gymvscalisthenics" element={guidePage(<GymVsCalisthenics />)} />
            <Route path="/training/fullbodyvssplit" element={guidePage(<FullBodyVsSplit />)} />
            <Route path="/training/restandrecovery" element={guidePage(<RestAndRecovery />)} />
            <Route path="/training/generalnutrition" element={guidePage(<GeneralNutrition />)} />
            <Route path="/training/conditioningactivation" element={guidePage(<ConditioningActivation />)} />
            <Route path="/training/plancheguide" element={guidePage(<PlancheGuide />)} />
            <Route path="/training/breakingplateaus" element={guidePage(<BreakingPlateaus />)} />
            <Route path="/training/creatornote" element={guidePage(<CreatorNote />)} />

            <Route path="/tutorials/pushup" element={<Pushup />} />
            <Route path="/tutorials/assistedpu" element={<AssistPu />} />
            <Route path="/tutorials/dip" element={<Dip />} />
            <Route path="/tutorials/elbowlever" element={<ElbowLever />} />
            <Route path="/tutorials/planchelean" element={<PlancheLean />} />
            <Route path="/tutorials/pseudopu" element={<PseudoPU />} />
            <Route path="/tutorials/tuckpl" element={<TuckPL />} />
            <Route path="/tutorials/tuckplpu" element={<TuckPLPU />} />
            <Route path="/tutorials/advtuckpl" element={<AdvTuckPL />} />
            <Route path="/tutorials/advtuckplpu" element={<AdvTuckPLPU />} />
            <Route
              path="/tutorials/superadvtuckpl"
              element={<SuperAdvTuckPL />}
            />
            <Route path="/tutorials/straddlepl" element={<StraddlePL />} />
            <Route path="/tutorials/straddleplpu" element={<StraddlePLPU />} />
            <Route path="/tutorials/halflaypl" element={<HalfLayPL />} />
            <Route path="/tutorials/fullpl" element={<FullPL />} />
            <Route path="/tutorials/fullplpu" element={<FullPLPU />} />
            <Route path="/tutorials/oapl" element={<OAPL />} />
            <Route path="/tutorials/maltese" element={<Maltese />} />
            <Route path="/tutorials/backlever" element={<BackLever />} />
            <Route
              path="/tutorials/ninetydeghold"
              element={<NinetyDegHold />}
            />

            <Route path="/tutorials/pikepu" element={<PikePU />} />
            <Route path="/tutorials/crowpose" element={<CrowPose />} />
            <Route path="/tutorials/assistedhs" element={<AssistedHS />} />
            <Route path="/tutorials/handstand" element={<Handstand />} />
            <Route
              path="/tutorials/elevatedpikepu"
              element={<ElevatedPikePU />}
            />
            <Route path="/tutorials/bas" element={<BentArmStand />} />
            <Route path="/tutorials/assistedhspu" element={<AssistedHSPU />} />
            <Route path="/tutorials/hspu" element={<HSPU />} />

            <Route
              path="/tutorials/assistedinvrow"
              element={<AssistedInvRow />}
            />
            <Route path="/tutorials/invertedrow" element={<InvertedRow />} />
            <Route path="/tutorials/tuckfl" element={<TuckFL />} />
            <Route path="/tutorials/tuckflrow" element={<TuckFLRow />} />
            <Route path="/tutorials/pikefl" element={<PikeFL />} />
            <Route path="/tutorials/pikeflrow" element={<PikeFLRow />} />
            <Route path="/tutorials/advtuckfl" element={<AdvTuckFL />} />
            <Route
              path="/tutorials/superadvtuckfl"
              element={<SuperAdvTuckFL />}
            />
            <Route path="/tutorials/advtuckflrow" element={<AdvTuckFLRow />} />
            <Route path="/tutorials/straddlefl" element={<StraddleFL />} />
            <Route
              path="/tutorials/straddleflrow"
              element={<StraddleFLRow />}
            />
            <Route path="/tutorials/halflayfl" element={<HalflayFL />} />
            <Route path="/tutorials/fullfl" element={<FrontLever />} />
            <Route path="/tutorials/fullflrow" element={<FullFLRow />} />
            <Route path="/tutorials/fltouch" element={<FLTouch />} />

            <Route path="/tutorials/deadhang" element={<Deadhang />} />
            <Route path="/tutorials/activehang" element={<ActiveHang />} />
            <Route path="/tutorials/assistpullup" element={<AssistPullup />} />
            <Route path="/tutorials/pullup" element={<Pullup />} />
            <Route
              path="/tutorials/scapulapullup"
              element={<ScapulaPullup />}
            />
            <Route path="/tutorials/chestpullup" element={<ChestPullup />} />
            <Route path="/tutorials/waistpullup" element={<WaistPullup />} />
            <Route path="/tutorials/muscleup" element={<MuscleUp />} />
            <Route path="/tutorials/archerpullup" element={<ArcherPullup />} />
            <Route path="/tutorials/cleanmuscleup" element={<CleanMuscleUp />} />
            <Route path="/tutorials/assistedoac" element={<AssistedOAC />} />
            <Route path="/tutorials/assistedoap" element={<AssistedOAP />} />
            <Route path="/tutorials/oacoap" element={<OACOAP />} />
            <Route path="/tutorials/weightedpullups" element={<WeightedPullups />} />

            <Route path="/tutorials/situp" element={<Situp />} />
            <Route path="/tutorials/hollowbody" element={<HollowBody />} />
            <Route path="/tutorials/lsitcompression" element={<LsitComp />} />
            <Route path="/tutorials/lsit" element={<Lsit />} />
            <Route path="/tutorials/dragonflag" element={<DragonFlag />} />

            <Route path="/tutorials/squat" element={<Squat />} />
            <Route path="/tutorials/splitsquat" element={<SplitSquat />} />
            <Route path="/tutorials/assistedpistolsquat" element={<AssistedPistolSquat />} />
            <Route path="/tutorials/bulgariansplitsquat" element={<BulgarianSplitSquat />} />
            <Route path="/tutorials/reversenordic" element={<ReverseNordic />} />
            <Route path="/tutorials/nordiccurl" element={<NordicCurl />} />
            <Route path="/tutorials/sissysquat" element={<SissySquat />} />
            <Route path="/tutorials/pistolsquat" element={<PistolSquat />} />
            <Route path="/tutorials/shrimpsquat" element={<ShrimpSquat />} />
            <Route path="/tutorials/dragonpistolsquat" element={<DragonPistolSquat />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </ScrollToTop>
        <TabBar />
      </HashRouter>
  );
}


export default App;
