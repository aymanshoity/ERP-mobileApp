import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Drawer } from 'react-native-drawer-layout';
import { Avatar } from 'react-native-paper';

const ProfileDrawer = () => {
   const [open, setOpen] = React.useState(false);
   return (
      <Drawer
         open={open}
         onOpen={() => setOpen(true)}
         onClose={() => setOpen(false)}
         renderDrawerContent={() => {
            return <Text>Drawer content</Text>;
         }}
      >
         <TouchableOpacity onPress={() => setOpen((prevOpen) => !prevOpen)}>
            <Avatar.Image size={36} source={require('../assets/images/chuppu.jpg')} />
         </TouchableOpacity>
         {/* <Button
     
     title={`${open ? 'Close' : 'Open'} drawer`}
   /> */}
      </Drawer>
   )
}

export default ProfileDrawer