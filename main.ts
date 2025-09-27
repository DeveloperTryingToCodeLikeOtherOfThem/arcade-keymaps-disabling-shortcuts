  declare namespace keymaps {
      //% shim=keymap::_setSystemKeys 
       function _setSystemKeys(screenshot: number, gif: number, menu: number, reset: number): void;
 }

//% block="keymap"
namespace keymaps {
    /**
  * Sets the keyboard input map for system keys.
  * @param screenshot The key code for 'screenshot'
  * @param gif The key code for 'gif'
  * @param menu The key code for 'menu'
  * @param reset The key code for 'reset'
  */
  //% blockId=set_system_keys block="set system keys %screenshot %gif %menu %reset"
    export function setSystemKeys(screenshot: keymap.KeyCode, gif: keymap.KeyCode, menu: keymap.KeyCode, reset: keymap.KeyCode) {
        _setSystemKeys(screenshot, gif, menu, reset);
    }
}