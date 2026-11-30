gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDplayerObjects1= [];
gdjs.Untitled_32sceneCode.GDplayerObjects2= [];
gdjs.Untitled_32sceneCode.GDplayerObjects3= [];
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects1= [];
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects2= [];
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects3= [];
gdjs.Untitled_32sceneCode.GDstrawberryObjects1= [];
gdjs.Untitled_32sceneCode.GDstrawberryObjects2= [];
gdjs.Untitled_32sceneCode.GDstrawberryObjects3= [];
gdjs.Untitled_32sceneCode.GDevilArronObjects1= [];
gdjs.Untitled_32sceneCode.GDevilArronObjects2= [];
gdjs.Untitled_32sceneCode.GDevilArronObjects3= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3= [];
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1= [];
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects2= [];
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects3= [];
gdjs.Untitled_32sceneCode.GDSparklesObjects1= [];
gdjs.Untitled_32sceneCode.GDSparklesObjects2= [];
gdjs.Untitled_32sceneCode.GDSparklesObjects3= [];
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects1= [];
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects2= [];
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects3= [];
gdjs.Untitled_32sceneCode.GDGasObjects1= [];
gdjs.Untitled_32sceneCode.GDGasObjects2= [];
gdjs.Untitled_32sceneCode.GDGasObjects3= [];
gdjs.Untitled_32sceneCode.GDbagObjects1= [];
gdjs.Untitled_32sceneCode.GDbagObjects2= [];
gdjs.Untitled_32sceneCode.GDbagObjects3= [];
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1= [];
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects2= [];
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects3= [];
gdjs.Untitled_32sceneCode.GDflower1Objects1= [];
gdjs.Untitled_32sceneCode.GDflower1Objects2= [];
gdjs.Untitled_32sceneCode.GDflower1Objects3= [];
gdjs.Untitled_32sceneCode.GDwallFlowerObjects1= [];
gdjs.Untitled_32sceneCode.GDwallFlowerObjects2= [];
gdjs.Untitled_32sceneCode.GDwallFlowerObjects3= [];
gdjs.Untitled_32sceneCode.GDtreeObjects1= [];
gdjs.Untitled_32sceneCode.GDtreeObjects2= [];
gdjs.Untitled_32sceneCode.GDtreeObjects3= [];
gdjs.Untitled_32sceneCode.GDwomanObjects1= [];
gdjs.Untitled_32sceneCode.GDwomanObjects2= [];
gdjs.Untitled_32sceneCode.GDwomanObjects3= [];
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects1= [];
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects2= [];
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects3= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDstrawberryObjects1Objects = Hashtable.newFrom({"strawberry": gdjs.Untitled_32sceneCode.GDstrawberryObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDpickedUpStarsEmitterObjects1Objects = Hashtable.newFrom({"pickedUpStarsEmitter": gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects2Objects = Hashtable.newFrom({"evilArron": gdjs.Untitled_32sceneCode.GDevilArronObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypointObjects2Objects = Hashtable.newFrom({"left_waypoint": gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects2 */
gdjs.copyArray(runtimeScene.getObjects("left_waypoint"), gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].returnVariable(gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects = Hashtable.newFrom({"evilArron": gdjs.Untitled_32sceneCode.GDevilArronObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypointObjects1Objects = Hashtable.newFrom({"right_waypoint": gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1});
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects1 */
gdjs.copyArray(runtimeScene.getObjects("right_waypoint"), gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDevilArronObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].getVariableString(gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDevilArronObjects2[k] = gdjs.Untitled_32sceneCode.GDevilArronObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDevilArronObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects2[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDevilArronObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDevilArronObjects1[k] = gdjs.Untitled_32sceneCode.GDevilArronObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDevilArronObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects = Hashtable.newFrom({"evilArron": gdjs.Untitled_32sceneCode.GDevilArronObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.asyncCallback14419460 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
{gdjs.evtTools.sound.playSound(runtimeScene, "4e9ac27bcc5fd56b14a5f47eb87de7bc61bccb49e683cf51f1349015c700d7c5_Coins 10.aac", false, 100, 1);
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(14419460, gdjs.Untitled_32sceneCode.asyncCallback14419460);
gdjs.Untitled_32sceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback14419460(runtimeScene, asyncObjectsList)), 14419460, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Untitled_32sceneCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDplayerObjects1[k] = gdjs.Untitled_32sceneCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDplayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDplayerObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, 0, 0, "");
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects = Hashtable.newFrom({"evilArron": gdjs.Untitled_32sceneCode.GDevilArronObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects = Hashtable.newFrom({"evilArron": gdjs.Untitled_32sceneCode.GDevilArronObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGasObjects1Objects = Hashtable.newFrom({"Gas": gdjs.Untitled_32sceneCode.GDGasObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Untitled_32sceneCode.GDplayerObjects1});
gdjs.Untitled_32sceneCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("left_waypoint"), gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("right_waypoint"), gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Untitled_32sceneCode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("strawberry"), gdjs.Untitled_32sceneCode.GDstrawberryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDstrawberryObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hunger_meter"), gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1);
/* Reuse gdjs.Untitled_32sceneCode.GDstrawberryObjects1 */
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDstrawberryObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDstrawberryObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1[i].getBehavior("Text").setText("I have reached" + " " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() + " " + "stars");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDpickedUpStarsEmitterObjects1Objects, (( gdjs.Untitled_32sceneCode.GDstrawberryObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDstrawberryObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDstrawberryObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDstrawberryObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList4(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gas"), gdjs.Untitled_32sceneCode.GDGasObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sparkles"), gdjs.Untitled_32sceneCode.GDSparklesObjects1);
gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Untitled_32sceneCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDSparklesObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDSparklesObjects1[i].setPosition((( gdjs.Untitled_32sceneCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDplayerObjects1[0].getCenterXInScene()),(( gdjs.Untitled_32sceneCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDplayerObjects1[0].getCenterYInScene()));
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGasObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGasObjects1[i].setPosition((( gdjs.Untitled_32sceneCode.GDevilArronObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDevilArronObjects1[0].getCenterXInScene()),(( gdjs.Untitled_32sceneCode.GDevilArronObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDevilArronObjects1[0].getCenterYInScene()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Untitled_32sceneCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDplayerObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("evilArron"), gdjs.Untitled_32sceneCode.GDevilArronObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Untitled_32sceneCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDevilArronObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDplayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDplayerObjects1[k] = gdjs.Untitled_32sceneCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDplayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDevilArronObjects1 */
gdjs.Untitled_32sceneCode.GDGasObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDevilArronObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDevilArronObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGasObjects1Objects, (( gdjs.Untitled_32sceneCode.GDGasObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDGasObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDGasObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDGasObjects1[0].getCenterYInScene()), "");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("_left_marker"), gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bag"), gdjs.Untitled_32sceneCode.GDbagObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDbagObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDbagObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1[0] : null), 300, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "r");
if (isConditionTrue_0) {
gdjs.Untitled_32sceneCode.GDplayerObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDplayerObjects1Objects, 0, 0, "");
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDplayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDplayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDplayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects3.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects3.length = 0;

gdjs.Untitled_32sceneCode.eventsList5(runtimeScene);
gdjs.Untitled_32sceneCode.GDplayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDplayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDplayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGROUND_9595TILEObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDstrawberryObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDevilArronObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDhunger_9595meterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSparklesObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDpickedUpStarsEmitterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGasObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDbagObjects3.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GD_9595left_9595markerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDflower1Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDwallFlowerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDtreeObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDwomanObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDStarry_9595Background_9595Stars_95952Objects3.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
