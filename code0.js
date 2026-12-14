gdjs.ArenaCode = {};
gdjs.ArenaCode.localVariables = [];
gdjs.ArenaCode.idToCallbackMap = new Map();
gdjs.ArenaCode.GDPlayerObjects1= [];
gdjs.ArenaCode.GDPlayerObjects2= [];
gdjs.ArenaCode.GDPlayerBulletObjects1= [];
gdjs.ArenaCode.GDPlayerBulletObjects2= [];
gdjs.ArenaCode.GDBackgroundObjects1= [];
gdjs.ArenaCode.GDBackgroundObjects2= [];
gdjs.ArenaCode.GDEnemyObjects1= [];
gdjs.ArenaCode.GDEnemyObjects2= [];
gdjs.ArenaCode.GDWinTextObjects1= [];
gdjs.ArenaCode.GDWinTextObjects2= [];
gdjs.ArenaCode.GDEnemyBulletObjects1= [];
gdjs.ArenaCode.GDEnemyBulletObjects2= [];
gdjs.ArenaCode.GDPlayerHealthTextObjects1= [];
gdjs.ArenaCode.GDPlayerHealthTextObjects2= [];
gdjs.ArenaCode.GDLoseTextObjects1= [];
gdjs.ArenaCode.GDLoseTextObjects2= [];
gdjs.ArenaCode.GDRestartTextObjects1= [];
gdjs.ArenaCode.GDRestartTextObjects2= [];


gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerBulletObjects1Objects = Hashtable.newFrom({"PlayerBullet": gdjs.ArenaCode.GDPlayerBulletObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.ArenaCode.GDEnemyObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects = Hashtable.newFrom({"EnemyBullet": gdjs.ArenaCode.GDEnemyBulletObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.ArenaCode.GDPlayerObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects = Hashtable.newFrom({"EnemyBullet": gdjs.ArenaCode.GDEnemyBulletObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.ArenaCode.GDPlayerObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerBulletObjects1Objects = Hashtable.newFrom({"PlayerBullet": gdjs.ArenaCode.GDPlayerBulletObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects = Hashtable.newFrom({"EnemyBullet": gdjs.ArenaCode.GDEnemyBulletObjects1});
gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects = Hashtable.newFrom({"EnemyBullet": gdjs.ArenaCode.GDEnemyBulletObjects1});
gdjs.ArenaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.ArenaCode.GDLoseTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("RestartText"), gdjs.ArenaCode.GDRestartTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinText"), gdjs.ArenaCode.GDWinTextObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PlayerShoot");
}
{for(var i = 0, len = gdjs.ArenaCode.GDWinTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDWinTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].setCenterYInScene(gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) / 2);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShoot");
}
{for(var i = 0, len = gdjs.ArenaCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDLoseTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDRestartTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDRestartTextObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerBullet"), gdjs.ArenaCode.GDPlayerBulletObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerBulletObjects1Objects, gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.ArenaCode.GDEnemyObjects1 */
/* Reuse gdjs.ArenaCode.GDPlayerBulletObjects1 */
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].returnVariable(gdjs.ArenaCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)).sub(1);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].getBehavior("FlashColor").Flash(0.12, "255;80;80", null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ArenaCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.ArenaCode.GDEnemyObjects1[i].getVariableNumber(gdjs.ArenaCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.ArenaCode.GDEnemyObjects1[k] = gdjs.ArenaCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.ArenaCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.ArenaCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("WinText"), gdjs.ArenaCode.GDWinTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Won");
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDWinTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDWinTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyBullet"), gdjs.ArenaCode.GDEnemyBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects, gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ArenaCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.ArenaCode.GDPlayerObjects1[i].getVariableNumber(gdjs.ArenaCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.ArenaCode.GDPlayerObjects1[k] = gdjs.ArenaCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.ArenaCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.ArenaCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].returnVariable(gdjs.ArenaCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).sub(1);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].getBehavior("FlashColor").Flash(0.12, "255;80;80", null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyBullet"), gdjs.ArenaCode.GDEnemyBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects, gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.ArenaCode.GDEnemyBulletObjects1 */
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerHealthText"), gdjs.ArenaCode.GDPlayerHealthTextObjects1);
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerHealthTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerHealthTextObjects1[i].setString("Health: " + gdjs.evtTools.common.toString(((gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.ArenaCode.GDPlayerObjects1[0].getVariables()).getFromIndex(0).getAsNumber()));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].setY(gdjs.evtTools.common.clamp((gdjs.ArenaCode.GDPlayerObjects1[i].getPointY("")), 0, gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) - (gdjs.ArenaCode.GDPlayerObjects1[i].getHeight())));
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].setX(gdjs.evtTools.common.clamp((gdjs.ArenaCode.GDPlayerObjects1[i].getPointX("")), 0, gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "PlayerShoot") >= 0.25;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);
gdjs.ArenaCode.GDPlayerBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDPlayerBulletObjects1Objects, (( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getPointX("")) + (( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getWidth()), (( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerBulletObjects1[i].addPolarForce(0, 600, 1);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerBulletObjects1[i].getBehavior("Resizable").setSize(64, 24);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerBulletObjects1[i].setCenterYInScene((( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getCenterYInScene()));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PlayerShoot");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "EnemyShoot") >= 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ArenaCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.ArenaCode.GDEnemyObjects1[i].getVariableNumber(gdjs.ArenaCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.ArenaCode.GDEnemyObjects1[k] = gdjs.ArenaCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.ArenaCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.ArenaCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);
gdjs.ArenaCode.GDEnemyBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects, (( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterXInScene()), (( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterYInScene()), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShoot");
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].getBehavior("Resizable").setSize(24, 24);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].setCenterPositionInScene((( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterXInScene()),(( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterYInScene()));
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].addForceTowardPosition((( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.ArenaCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDPlayerObjects1[0].getCenterYInScene()), 360, 1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);
gdjs.ArenaCode.GDEnemyBulletObjects1.length = 0;

{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].getBehavior("FireBullet").Fire((gdjs.ArenaCode.GDEnemyObjects1[i].getCenterXInScene()), (gdjs.ArenaCode.GDEnemyObjects1[i].getCenterYInScene()), gdjs.ArenaCode.mapOfGDgdjs_9546ArenaCode_9546GDEnemyBulletObjects1Objects, 180, 180, null);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].getBehavior("Resizable").setSize(16, 16);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].setCenterPositionInScene((( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterXInScene()),(( gdjs.ArenaCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.ArenaCode.GDEnemyObjects1[0].getCenterYInScene()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Playing");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ArenaCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.ArenaCode.GDPlayerObjects1[i].getVariableNumber(gdjs.ArenaCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.ArenaCode.GDPlayerObjects1[k] = gdjs.ArenaCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.ArenaCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseText"), gdjs.ArenaCode.GDLoseTextObjects1);
/* Reuse gdjs.ArenaCode.GDPlayerObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Lost");
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDLoseTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDLoseTextObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() != "Playing");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(8943300);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.ArenaCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("EnemyBullet"), gdjs.ArenaCode.GDEnemyBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.ArenaCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerBullet"), gdjs.ArenaCode.GDPlayerBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("RestartText"), gdjs.ArenaCode.GDRestartTextObjects1);
{for(var i = 0, len = gdjs.ArenaCode.GDRestartTextObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDRestartTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerObjects1[i].activateBehavior("TopDownMovement", false);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyObjects1[i].activateBehavior("EllipseMovement", false);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDPlayerBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDPlayerBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.ArenaCode.GDEnemyBulletObjects1.length ;i < len;++i) {
    gdjs.ArenaCode.GDEnemyBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() != "Playing");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "r");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Arena", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isMusicOnChannelStopped(runtimeScene, 1);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/arena-loop.ogg", 1, true, 15, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "m");
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, 15 - gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1));
}
}

}


};

gdjs.ArenaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ArenaCode.GDPlayerObjects1.length = 0;
gdjs.ArenaCode.GDPlayerObjects2.length = 0;
gdjs.ArenaCode.GDPlayerBulletObjects1.length = 0;
gdjs.ArenaCode.GDPlayerBulletObjects2.length = 0;
gdjs.ArenaCode.GDBackgroundObjects1.length = 0;
gdjs.ArenaCode.GDBackgroundObjects2.length = 0;
gdjs.ArenaCode.GDEnemyObjects1.length = 0;
gdjs.ArenaCode.GDEnemyObjects2.length = 0;
gdjs.ArenaCode.GDWinTextObjects1.length = 0;
gdjs.ArenaCode.GDWinTextObjects2.length = 0;
gdjs.ArenaCode.GDEnemyBulletObjects1.length = 0;
gdjs.ArenaCode.GDEnemyBulletObjects2.length = 0;
gdjs.ArenaCode.GDPlayerHealthTextObjects1.length = 0;
gdjs.ArenaCode.GDPlayerHealthTextObjects2.length = 0;
gdjs.ArenaCode.GDLoseTextObjects1.length = 0;
gdjs.ArenaCode.GDLoseTextObjects2.length = 0;
gdjs.ArenaCode.GDRestartTextObjects1.length = 0;
gdjs.ArenaCode.GDRestartTextObjects2.length = 0;

gdjs.ArenaCode.eventsList0(runtimeScene);
gdjs.ArenaCode.GDPlayerObjects1.length = 0;
gdjs.ArenaCode.GDPlayerObjects2.length = 0;
gdjs.ArenaCode.GDPlayerBulletObjects1.length = 0;
gdjs.ArenaCode.GDPlayerBulletObjects2.length = 0;
gdjs.ArenaCode.GDBackgroundObjects1.length = 0;
gdjs.ArenaCode.GDBackgroundObjects2.length = 0;
gdjs.ArenaCode.GDEnemyObjects1.length = 0;
gdjs.ArenaCode.GDEnemyObjects2.length = 0;
gdjs.ArenaCode.GDWinTextObjects1.length = 0;
gdjs.ArenaCode.GDWinTextObjects2.length = 0;
gdjs.ArenaCode.GDEnemyBulletObjects1.length = 0;
gdjs.ArenaCode.GDEnemyBulletObjects2.length = 0;
gdjs.ArenaCode.GDPlayerHealthTextObjects1.length = 0;
gdjs.ArenaCode.GDPlayerHealthTextObjects2.length = 0;
gdjs.ArenaCode.GDLoseTextObjects1.length = 0;
gdjs.ArenaCode.GDLoseTextObjects2.length = 0;
gdjs.ArenaCode.GDRestartTextObjects1.length = 0;
gdjs.ArenaCode.GDRestartTextObjects2.length = 0;


return;

}

gdjs['ArenaCode'] = gdjs.ArenaCode;
