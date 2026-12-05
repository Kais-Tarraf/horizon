import { Input } from "./ui/input";
import { FormControl, FormField, FormLabel, FormMessage, FormItem } from "./ui/form";
import { Control, FieldPath } from "react-hook-form";
import z from "zod";
import { authFormSchema } from "@/lib/utils";

const formSchema = authFormSchema("sign-up");

interface CustomInput {
	control: Control<z.infer<typeof formSchema>>;
	fieldName: FieldPath<z.infer<typeof formSchema>>;
	label: string;
	placeholder: string;
}
const CustomInput = ({
	control,
	fieldName,
	label,
	placeholder,
}: CustomInput) => {
	return (
		<FormField
			control={control}
			name={fieldName}
			render={({ field }) => (
				<FormItem className="form-item">
					<FormLabel className="form-label">{label}</FormLabel>
					<div className="flex w-full flex-col">
						<FormControl>
							<Input
								className="input-class"
								placeholder={placeholder}
								type={fieldName === "password" ? "password" : "text"}
								{...field}
							/>
						</FormControl>
						<FormMessage className="form-message mt-2" />
					</div>
				</FormItem>
			)}
		/>
	);
};

export default CustomInput;
