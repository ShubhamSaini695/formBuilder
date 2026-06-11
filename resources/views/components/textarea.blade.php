@props(['label', 'placeholder' => '', 'required' => false, 'name' => '', 'value' => '', 'class' => ''])

<div class="form-group {{ $class }}">
    @if($label)
        <label for="{{ $name }}" class="form-label">
            {{ $label }}
            @if($required) <span class="required-star">*</span> @endif
        </label>
    @endif
    <textarea 
        id="{{ $name }}" 
        name="{{ $name }}" 
        placeholder="{{ $placeholder }}" 
        class="form-control"
        @if($required) required @endif
    >{{ $value }}</textarea>
</div>
