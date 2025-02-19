import { View, Text, Image,TextInput, TouchableOpacity, Button, Platform, StyleSheet, ScrollView, KeyboardAvoidingView, Alert } from 'react-native'
import React from 'react'
import { Feather } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { signIn } from '@/actions/authActions';
import { useDispatch } from 'react-redux';
import { login } from '@/redux/slices/userSlice';
import { router } from 'expo-router';
import CustomLoader from '@/components/CustomLoadingLoader';
type FormData = {
  username: string
  password: string
}

const LoginPage = () => {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const dispatch=useDispatch()
  const { handleSubmit, control, reset, formState: { errors } } = useForm<FormData>()
  const onSubmit = (data: FormData) => {
    setLoading(true)
    signIn(data)
   .then(result=>{
      // //console.log(result)
      if(result !== false){
        dispatch(login(result))
        setLoading(false)
        router.push({pathname:'/(dashboard)'})
      }else{
        setLoading(false)
      }
      
   })
  };


  return (
    <KeyboardAvoidingView className='flex-1 w-full' behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps='handled' contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1f2937',width:'100%' }}>
        <View className='flex-1 justify-center items-center w-full'>
          <Image className="w-[180px] h-[100px]"
            source={require("../../assets/images/LSERP.png")}
            resizeMode="center"

          />
          <Text className='text-white mb-10 text-xl '>Login Page</Text>
          <View className='w-[85%] mx-auto  '>
            <View className='mb-8'>
              <View className=' flex flex-col justify-center items-start  gap-2 w-full mb-1'>
                <Text className='text-white'>Username:</Text>
                <Controller
                  control={control}
                  name="username"
                  rules={{
                    required: 'username is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid username	',
                    },
                  }}

                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      defaultValue='admin@theicthub.com'
                      placeholder='Enter your email'
                      className='bg-white w-full p-2 rounded-sm'
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                    />

                  )}


                />

              </View>
              {errors.username && <Text className='text-red-400 text-right'>{errors.username.message}</Text>}
            </View>

            <View className='mb-8'>
              <View className=' flex flex-col justify-center items-start  gap-2  mb-1'>
                <Text className='text-white'>Password:</Text>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className='flex flex-row items-center'>
                      <TextInput
                        className='bg-white p-2 flex-1 rounded-sm'
                        defaultValue='admin@theicthub'
                        placeholder='Enter your password'
                        keyboardType='default'
                        secureTextEntry={!isPasswordVisible}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        value={value}
                      />
                     <TouchableOpacity onPress={()=>setIsPasswordVisible(!isPasswordVisible)} className=' absolute right-0 mr-2'>
                       <Feather name={isPasswordVisible? 'eye':'eye-off'} size={20} color="#334155"/>
                       </TouchableOpacity>
                    </View>


                  )}


                />

              </View>
              {errors.password && <Text className='text-red-400 text-right'>{errors.password.message}</Text>}

            </View>


            <TouchableOpacity className='mb-8'>
              <Button color="#dc2626"
                title="Login"
                onPress={handleSubmit(onSubmit)}
              />
            </TouchableOpacity>
          </View>
        </View>
        {loading && <CustomLoader visible={loading}/>}
      </ScrollView>
    </KeyboardAvoidingView>


  )
}


export default LoginPage