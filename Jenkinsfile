pipeline{
agent any
environment{
	username="pvdr8978"
	password="PVdr@8978"
	image="backend"
}
stages{
  stage('checkout'){
		steps{
		git branch :'master',
		    url : 'https://github.com/venkatadurgaraoponnaganti/backend.git'
}
}
stage('build'){
	steps{
	sh '''
	docker build -t "$username"/"$image" .
	'''
}}
stage('deploy'){
	steps{
		sh '''
		echo "$password" | docker login -u "$username" --password-stdin 
		docker push "$username"/"$image"
		'''
}}
}
post{
	success{
		echo "successfull"
}
	failure{
		echo "fail"
}

}

}
