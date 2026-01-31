import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraType, CameraView, FlashMode, useCameraPermissions } from "expo-camera";
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { useEffect, useRef, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions()
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions()
  const [image, setImage] = useState<string>('')
  const [type, setType] = useState<CameraType>('back')
  const [flash, setFlash] = useState<FlashMode>('off')
  const cameraRef = useRef<any>(null)

  useEffect(() => {

    if (!cameraPermission?.granted) {
      requestCameraPermission()
    }

    if (!mediaPermission?.granted) {
      requestMediaPermission()
    }

  }, [])

  const toggleFlashMode = () => {
    setFlash(flash === 'on' ? 'off' : 'on')
  }

  const toggleCameraFacing = () => {
    setType(type === 'back' ? 'front' : 'back')
  }

  const getFlashIcon = () => {
    return flash === 'on' ? 'flash-outline' : 'flash-off-outline'
  }

  const takePicture = async () => {
    try {
      if (!cameraRef) { return }
      const data = await cameraRef.current.takePictureAsync()
      console.log(data)
      setImage(data.uri)
    } catch (error) {
      console.log(error)
    }
  }

  const resetPicture = () => {
    setImage('')
  }

  const savePicture = async () => {
    try {
      if (!image) { return }
      await MediaLibrary.createAssetAsync(image)
      alert('Picture saved 👏')
      resetPicture()
    } catch (error) {
      console.log(error)
    }
  }

  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.85
      })

      if (!result.canceled) {
        setImage(result.assets[0].uri)
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#000'
      }}
    >
      {image ?
        <>
          <Image source={{ uri: image }} style={{ flex: 1 }} />
          <View style={styles.resultBar}>
            <TouchableOpacity style={styles.sideButton} activeOpacity={0.6} onPress={savePicture}>
              <Ionicons name="checkmark-circle-outline" size={32} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sideButton} activeOpacity={0.6} onPress={resetPicture}>
              <Ionicons name="close-circle-outline" size={32} color="white" />
            </TouchableOpacity>
          </View>
        </> :
        <>
          <CameraView style={{ flex: 1 }} facing={type} flash={flash} ref={cameraRef} />
          
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.sideButton} activeOpacity={0.6} onPress={toggleCameraFacing}>
              <Ionicons name="camera-reverse-outline" size={32} color="white" />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.sideButton} activeOpacity={0.6} onPress={pickImage}>
              <Ionicons name="images-outline" size={32} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.captureButton} activeOpacity={0.8} onPress={takePicture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.sideButton} activeOpacity={0.6} onPress={toggleFlashMode}>
              <Ionicons name={getFlashIcon()} size={32} color="white" />
            </TouchableOpacity>
          </View>
        </>}
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 48,
    paddingHorizontal: 48,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%'
  },
  resultBar: { 
    width: '100%', 
    position: 'absolute', 
    bottom: 48, 
    alignItems: 'center', 
    flexDirection: 'row', 
    alignContent: 'center', 
    justifyContent: 'center' 
  },
  bottomBar: {
    position: 'absolute',
    bottom: 48,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 48,
  },
  sideButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
})